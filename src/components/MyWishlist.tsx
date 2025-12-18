'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  Button,
  TextField,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  Box,
  Typography,
  CircularProgress,
  Link as MuiLink,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { useTranslations } from '@/context/LocaleContext';

interface WishlistItem {
  id: string;
  title: string;
  description: string | null;
  link: string | null;
  priority: number;
}

interface MyWishlistProps {
  participantId: string;
  initialItems: WishlistItem[];
}

/**
 * MyWishlist - Gestion de la wishlist personnelle
 *
 * Migré vers Material-UI avec :
 * - MUI Card pour le container
 * - MUI Dialog pour le formulaire d'ajout
 * - MUI List pour les items
 * - MUI IconButton pour les actions
 * - Thème Saint-Sylvestre
 */
export function MyWishlist({ participantId, initialItems }: MyWishlistProps) {
  const t = useTranslations('wishlist');
  const tCommon = useTranslations('common');
  const [items, setItems] = useState<WishlistItem[]>(initialItems);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participantId,
          title: title.trim(),
          description: description.trim() || null,
          link: link.trim() || null,
        }),
      });

      if (response.ok) {
        const newItem = await response.json();
        setItems([...items, newItem]);
        setTitle('');
        setDescription('');
        setLink('');
        setIsDialogOpen(false);
      }
    } catch (error) {
      console.error('Error adding wishlist item:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (itemId: string) => {
    try {
      const response = await fetch(`/api/wishlist/${itemId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setItems(items.filter((item) => item.id !== itemId));
      }
    } catch (error) {
      console.error('Error deleting wishlist item:', error);
    }
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setTitle('');
    setDescription('');
    setLink('');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Header Card */}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <AutoAwesomeIcon sx={{ fontSize: 24, color: '#D4AF37' }} />
              <Box>
                <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', color: '#F8FAFC' }}>
                  {t('title')}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(248, 250, 252, 0.6)' }}>
                  {t('subtitle')}
                </Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setIsDialogOpen(true)}
              sx={{ textTransform: 'none' }}
            >
              {t('addItem')}
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Items List */}
      {items.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <Typography sx={{ fontSize: '3rem', mb: 2 }}>🎁</Typography>
            <Typography sx={{ color: 'rgba(248, 250, 252, 0.6)' }}>{t('empty')}</Typography>
          </CardContent>
        </Card>
      ) : (
        <List sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 0 }}>
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" sx={{ color: '#F8FAFC', fontWeight: 500, mb: 0.5 }}>
                      {item.title}
                    </Typography>
                    {item.description && (
                      <Typography variant="body2" sx={{ color: 'rgba(248, 250, 252, 0.6)', mb: 1 }}>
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
                          fontSize: '0.875rem',
                          textDecoration: 'none',
                          '&:hover': {
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        <OpenInNewIcon sx={{ fontSize: 12 }} />
                        Voir le lien
                      </MuiLink>
                    )}
                  </Box>
                  <IconButton
                    onClick={() => handleDelete(item.id)}
                    size="small"
                    sx={{
                      color: 'rgba(248, 250, 252, 0.4)',
                      '&:hover': {
                        color: '#EF4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                      },
                    }}
                    title={tCommon('delete')}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          ))}
        </List>
      )}

      {/* Add Dialog */}
      <Dialog
        open={isDialogOpen}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
            border: '1px solid rgba(212, 175, 55, 0.2)',
          },
        }}
      >
        <DialogTitle sx={{ color: '#F8FAFC', fontFamily: '"Playfair Display", serif' }}>
          {t('addItem')}
        </DialogTitle>
        <Box component="form" onSubmit={handleAdd}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 2 }}>
            <TextField
              label={t('itemTitle')}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('itemTitlePlaceholder')}
              required
              fullWidth
              autoFocus
              InputLabelProps={{
                sx: { color: '#D4AF37' },
              }}
            />
            <TextField
              label={t('itemDescription')}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('itemDescriptionPlaceholder')}
              fullWidth
              multiline
              rows={2}
              InputLabelProps={{
                sx: { color: '#D4AF37' },
              }}
            />
            <TextField
              label={t('itemLink')}
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder={t('itemLinkPlaceholder')}
              fullWidth
              InputLabelProps={{
                sx: { color: '#D4AF37' },
              }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
            <Button onClick={handleCloseDialog} sx={{ textTransform: 'none', color: '#CBD5E1' }}>
              {tCommon('cancel')}
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isLoading || !title.trim()}
              startIcon={isLoading ? <CircularProgress size={16} /> : null}
              sx={{ textTransform: 'none' }}
            >
              {isLoading ? '...' : tCommon('add')}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
