'use client';

import { useState } from 'react';
import { Box, Tabs, Tab, Card, CardContent, Typography, List, ListItem, IconButton } from '@mui/material';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import GroupIcon from '@mui/icons-material/Group';
import FavoriteIcon from '@mui/icons-material/Favorite';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useTranslations } from '@/context/LocaleContext';
import { MyWishlist } from './MyWishlist';
import { AllWishlists } from './AllWishlists';
import type { Event, Participant, WishlistItem } from '@prisma/client';

type ParticipantWithWishlist = Participant & {
  wishlistItems: WishlistItem[];
};

type ParticipantWithAssignment = Participant & {
  assignedTo: ParticipantWithWishlist | null;
  wishlistItems: WishlistItem[];
};

interface ParticipantDashboardProps {
  participant: ParticipantWithAssignment;
  event: Event;
  allParticipants: ParticipantWithWishlist[];
}

/**
 * ParticipantDashboard - Dashboard principal du participant
 *
 * Migré vers Material-UI avec :
 * - MUI Tabs pour la navigation
 * - Réutilisation de MyWishlist et AllWishlists déjà migrés
 * - MyDrawSection avec Cards MUI
 * - Thème Saint-Sylvestre
 */
export function ParticipantDashboard({
  participant,
  event,
  allParticipants,
}: ParticipantDashboardProps) {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'rgba(212, 175, 55, 0.2)' }}>
        <Tabs
          value={activeTab}
          onChange={(_, newValue) => setActiveTab(newValue)}
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: '#D4AF37',
              height: 3,
              borderRadius: '3px 3px 0 0',
            },
            '& .MuiTab-root': {
              color: 'rgba(248, 250, 252, 0.7)',
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '0.9375rem',
              minHeight: 48,
              '&.Mui-selected': {
                color: '#D4AF37',
              },
              '&:hover': {
                color: '#F8FAFC',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
              },
            },
          }}
        >
          <Tab icon={<CardGiftcardIcon />} iconPosition="start" label={t('myDraw.title')} />
          <Tab icon={<AutoAwesomeIcon />} iconPosition="start" label={t('wishlist.title')} />
          <Tab icon={<GroupIcon />} iconPosition="start" label={t('wishlist.allWishlists')} />
        </Tabs>
      </Box>

      {/* Content */}
      {activeTab === 0 && <MyDrawSection participant={participant} event={event} />}
      {activeTab === 1 && <MyWishlist participantId={participant.id} initialItems={participant.wishlistItems} />}
      {activeTab === 2 && <AllWishlists participants={allParticipants} currentParticipantId={participant.id} />}
    </Box>
  );
}

/**
 * MyDrawSection - Affiche l'assignation du participant
 */
function MyDrawSection({
  participant,
  event,
}: {
  participant: ParticipantWithAssignment;
  event: Event;
}) {
  const t = useTranslations();

  if (!event.drawCompleted || !participant.assignedTo) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 8 }}>
          <Typography sx={{ fontSize: '4rem', mb: 3 }}>🎁</Typography>
          <Typography
            variant="h4"
            sx={{
              fontFamily: '"Playfair Display", serif',
              color: '#F8FAFC',
              mb: 2,
            }}
          >
            {t('myDraw.notDrawnYet')}
          </Typography>
          <Typography sx={{ color: 'rgba(248, 250, 252, 0.7)', mb: 3 }}>
            {t('myDraw.waitForDraw')}
          </Typography>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              color: '#D4AF37',
            }}
          >
            <AccessTimeIcon sx={{ fontSize: 16 }} />
            <Typography sx={{ fontSize: '0.875rem' }}>{t('myDraw.waitForDraw')}</Typography>
          </Box>
        </CardContent>
      </Card>
    );
  }

  const assignedTo = participant.assignedTo;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Reveal card */}
      <Card
        sx={{
          background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
          border: '2px solid #D4AF37',
          boxShadow: '0 8px 32px rgba(212, 175, 55, 0.4)',
        }}
      >
        <CardContent sx={{ textAlign: 'center', py: 6 }}>
          <Typography
            sx={{
              color: '#D4AF37',
              fontSize: '0.875rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              mb: 3,
            }}
          >
            {t('myDraw.youGiftTo')}
          </Typography>
          <Typography sx={{ fontSize: '3.5rem', mb: 3 }}>🎁</Typography>
          <Typography
            sx={{
              fontFamily: '"Great Vibes", cursive',
              fontSize: '2.75rem',
              color: '#F8FAFC',
              textShadow: '0 2px 20px rgba(212, 175, 55, 0.5)',
            }}
          >
            ✨ {assignedTo.name} ✨
          </Typography>
        </CardContent>
      </Card>

      {/* Their wishlist */}
      <Card
        sx={{
          background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
          border: '1px solid rgba(212, 175, 55, 0.3)',
        }}
      >
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <FavoriteIcon sx={{ fontSize: 20, color: '#D4AF37' }} />
            <Typography
              variant="h6"
              sx={{
                fontFamily: '"Playfair Display", serif',
                color: '#D4AF37',
              }}
            >
              {t('myDraw.theirWishlist')}
            </Typography>
          </Box>

          {assignedTo.wishlistItems.length === 0 ? (
            <Typography
              sx={{
                color: 'rgba(248, 250, 252, 0.5)',
                fontStyle: 'italic',
              }}
            >
              {t('myDraw.noWishlist')}
            </Typography>
          ) : (
            <List sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 0 }}>
              {assignedTo.wishlistItems.map((item) => (
                <ListItem
                  key={item.id}
                  sx={{
                    backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    borderRadius: 2,
                    p: 3,
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 2,
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      sx={{
                        color: '#F8FAFC',
                        fontWeight: 500,
                        mb: item.description ? 1 : 0,
                      }}
                    >
                      {item.title}
                    </Typography>
                    {item.description && (
                      <Typography
                        sx={{
                          color: 'rgba(248, 250, 252, 0.6)',
                          fontSize: '0.875rem',
                        }}
                      >
                        {item.description}
                      </Typography>
                    )}
                  </Box>
                  {item.link && (
                    <IconButton
                      component="a"
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: '#D4AF37',
                        '&:hover': {
                          backgroundColor: 'rgba(212, 175, 55, 0.1)',
                        },
                      }}
                    >
                      <OpenInNewIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  )}
                </ListItem>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
