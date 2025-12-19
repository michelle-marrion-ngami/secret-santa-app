'use client';

import {
  Grid,
  Card,
  CardContent,
  Box,
  Typography,
  Avatar,
  Chip,
  Link as MuiLink,
  List,
  ListItem,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useTranslations } from '@/context/LocaleContext';

interface WishlistItem {
  id: string;
  title: string;
  description: string | null;
  link: string | null;
}

interface Participant {
  id: string;
  name: string;
  wishlistItems: WishlistItem[];
}

interface AllWishlistsProps {
  participants: Participant[];
  currentParticipantId: string;
}

/**
 * AllWishlists - Affichage de toutes les wishlists des participants
 *
 * Migré vers Material-UI avec :
 * - MUI Grid pour la grille responsive
 * - MUI Card pour chaque participant
 * - MUI Avatar pour l'icône utilisateur
 * - MUI Chip pour le badge "vous"
 * - MUI List pour les items de wishlist
 * - Thème Saint-Sylvestre
 */
export function AllWishlists({ participants, currentParticipantId }: AllWishlistsProps) {
  const t = useTranslations('wishlist');

  // Trier les participants par nom, mais mettre l'utilisateur courant en premier
  const sortedParticipants = [...participants].sort((a, b) => {
    if (a.id === currentParticipantId) return -1;
    if (b.id === currentParticipantId) return 1;
    return a.name.localeCompare(b.name);
  });

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 2 }}>
        <Typography
          variant="h4"
          sx={{
            fontFamily: '"Playfair Display", serif',
            color: '#F8FAFC',
            mb: 1,
          }}
        >
          {t('allWishlists')}
        </Typography>
        <Typography sx={{ color: 'rgba(248, 250, 252, 0.6)' }}>
          {t('allWishlistsSubtitle')}
        </Typography>
      </Box>

      {/* Grid de participants */}
      <Grid container spacing={2}>
        {sortedParticipants.map((participant) => (
          <Grid item xs={12} md={6} key={participant.id}>
            <Card
              sx={{
                background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
                border:
                  participant.id === currentParticipantId
                    ? '2px solid #D4AF37'
                    : '1px solid rgba(212, 175, 55, 0.2)',
                boxShadow:
                  participant.id === currentParticipantId
                    ? '0 4px 20px rgba(212, 175, 55, 0.3)'
                    : 'none',
              }}
            >
              <CardContent>
                {/* Header participant */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                  <Avatar
                    sx={{
                      width: 40,
                      height: 40,
                      backgroundColor: 'rgba(212, 175, 55, 0.2)',
                      color: '#D4AF37',
                    }}
                  >
                    <PersonIcon sx={{ fontSize: 20 }} />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Typography sx={{ color: '#F8FAFC', fontWeight: 500 }}>
                        {participant.name}
                      </Typography>
                      {participant.id === currentParticipantId && (
                        <Chip
                          label={t('you')}
                          size="small"
                          sx={{
                            height: 20,
                            backgroundColor: 'rgba(212, 175, 55, 0.2)',
                            color: '#D4AF37',
                            fontSize: '0.75rem',
                            fontWeight: 500,
                          }}
                        />
                      )}
                    </Box>
                    <Typography sx={{ color: 'rgba(248, 250, 252, 0.5)', fontSize: '0.75rem', mt: 0.5 }}>
                      {participant.wishlistItems.length} souhait
                      {participant.wishlistItems.length !== 1 ? 's' : ''}
                    </Typography>
                  </Box>
                </Box>

                {/* Liste des items */}
                {participant.wishlistItems.length === 0 ? (
                  <Typography
                    sx={{
                      color: 'rgba(248, 250, 252, 0.4)',
                      fontSize: '0.875rem',
                      fontStyle: 'italic',
                    }}
                  >
                    {t('noItems')}
                  </Typography>
                ) : (
                  <List sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, p: 0 }}>
                    {participant.wishlistItems.map((item) => (
                      <ListItem
                        key={item.id}
                        sx={{
                          backgroundColor: 'rgba(0, 0, 0, 0.2)',
                          borderRadius: 2,
                          p: 2,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-start',
                        }}
                      >
                        <Typography
                          sx={{
                            color: '#F8FAFC',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                          }}
                        >
                          {item.title}
                        </Typography>
                        {item.description && (
                          <Typography
                            sx={{
                              color: 'rgba(248, 250, 252, 0.5)',
                              fontSize: '0.75rem',
                              mt: 0.5,
                            }}
                          >
                            {item.description}
                          </Typography>
                        )}
                        {item.link && (
                          <MuiLink
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 0.5,
                              color: '#D4AF37',
                              fontSize: '0.75rem',
                              textDecoration: 'none',
                              mt: 0.5,
                              '&:hover': {
                                textDecoration: 'underline',
                              },
                            }}
                          >
                            <OpenInNewIcon sx={{ fontSize: 12 }} />
                            Lien
                          </MuiLink>
                        )}
                      </ListItem>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
