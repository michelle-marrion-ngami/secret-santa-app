'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  TextField,
  Button,
  Alert,
  CircularProgress,
  InputAdornment,
  Box,
  Typography,
  Divider,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { fr, enUS } from 'date-fns/locale';
import LabelIcon from '@mui/icons-material/Label';
import DescriptionIcon from '@mui/icons-material/Description';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { useTranslations, useLocale } from '@/context/LocaleContext';

/**
 * CreateEventForm - Formulaire de création d'événement Secret Santa
 *
 * Migré vers Material-UI avec :
 * - MUI TextField pour tous les inputs
 * - MUI DatePicker pour la date
 * - MUI Button avec loading state
 * - MUI Alert pour les erreurs
 * - Thème Saint-Sylvestre
 */
export function CreateEventForm() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    giftDate: null as Date | null,
    creatorName: '',
    creatorEmail: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          giftDate: formData.giftDate?.toISOString().split('T')[0] || '',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Une erreur est survenue');
        setIsLoading(false);
        return;
      }

      // Rediriger vers une page de confirmation
      router.push(`/create/success?email=${encodeURIComponent(formData.creatorEmail)}`);
    } catch {
      setError('Une erreur est survenue');
      setIsLoading(false);
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={locale === 'fr' ? fr : enUS}>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {/* Event name */}
        <Box>
          <Typography
            component="label"
            htmlFor="name"
            sx={{
              display: 'block',
              color: '#D4AF37',
              fontSize: '0.875rem',
              mb: 1,
              fontWeight: 500,
            }}
          >
            {t('event.name')} *
          </Typography>
          <TextField
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder={t('event.namePlaceholder')}
            required
            fullWidth
            disabled={isLoading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LabelIcon sx={{ color: 'rgba(248, 250, 252, 0.4)' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Description */}
        <Box>
          <Typography
            component="label"
            htmlFor="description"
            sx={{
              display: 'block',
              color: '#D4AF37',
              fontSize: '0.875rem',
              mb: 1,
              fontWeight: 500,
            }}
          >
            {t('event.description')}
          </Typography>
          <TextField
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder={t('event.descriptionPlaceholder')}
            fullWidth
            multiline
            rows={4}
            disabled={isLoading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1 }}>
                  <DescriptionIcon sx={{ color: 'rgba(248, 250, 252, 0.4)' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Gift date */}
        <Box>
          <Typography
            component="label"
            sx={{
              display: 'block',
              color: '#D4AF37',
              fontSize: '0.875rem',
              mb: 1,
              fontWeight: 500,
            }}
          >
            {t('event.giftDate')}
          </Typography>
          <DatePicker
            value={formData.giftDate}
            onChange={(newDate) => setFormData({ ...formData, giftDate: newDate })}
            disabled={isLoading}
            slotProps={{
              textField: {
                fullWidth: true,
                placeholder: locale === 'fr' ? 'JJ/MM/AAAA' : 'MM/DD/YYYY',
              },
            }}
          />
        </Box>

        {/* Separator */}
        <Divider sx={{ borderColor: 'rgba(212, 175, 55, 0.2)', my: 2 }}>
          <Typography sx={{ color: 'rgba(248, 250, 252, 0.7)', fontSize: '0.875rem', px: 2 }}>
            {locale === 'fr' ? 'Vos informations (vous serez le Super Admin)' : 'Your information (you will be the Super Admin)'}
          </Typography>
        </Divider>

        {/* Creator name */}
        <Box>
          <Typography
            component="label"
            htmlFor="creatorName"
            sx={{
              display: 'block',
              color: '#D4AF37',
              fontSize: '0.875rem',
              mb: 1,
              fontWeight: 500,
            }}
          >
            {t('participants.name')} *
          </Typography>
          <TextField
            id="creatorName"
            type="text"
            value={formData.creatorName}
            onChange={(e) => setFormData({ ...formData, creatorName: e.target.value })}
            placeholder={t('participants.namePlaceholder')}
            required
            fullWidth
            disabled={isLoading}
          />
        </Box>

        {/* Creator email */}
        <Box>
          <Typography
            component="label"
            htmlFor="creatorEmail"
            sx={{
              display: 'block',
              color: '#D4AF37',
              fontSize: '0.875rem',
              mb: 1,
              fontWeight: 500,
            }}
          >
            {t('participants.email')} *
          </Typography>
          <TextField
            id="creatorEmail"
            type="email"
            value={formData.creatorEmail}
            onChange={(e) => setFormData({ ...formData, creatorEmail: e.target.value })}
            placeholder={t('participants.emailPlaceholder')}
            required
            fullWidth
            disabled={isLoading}
            inputProps={{
              pattern: '.*@aglgroup\\.com$',
            }}
          />
          <Typography
            sx={{
              color: 'rgba(248, 250, 252, 0.4)',
              fontSize: '0.75rem',
              mt: 1,
            }}
          >
            {t('auth.invalidDomain')}
          </Typography>
        </Box>

        {/* Error message */}
        {error && (
          <Alert
            severity="error"
            sx={{
              backgroundColor: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              color: '#FCA5A5',
              '& .MuiAlert-icon': {
                color: '#EF4444',
              },
            }}
          >
            {error}
          </Alert>
        )}

        {/* Submit button */}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={isLoading || !formData.creatorEmail.endsWith('@aglgroup.com')}
          startIcon={
            isLoading ? (
              <CircularProgress size={16} sx={{ color: '#D4AF37' }} />
            ) : (
              <AutoAwesomeIcon />
            )
          }
          sx={{
            py: 1.5,
            background: isLoading
              ? 'rgba(100, 116, 139, 0.3)'
              : 'linear-gradient(135deg, #D4AF37 0%, #F4E4BA 50%, #D4AF37 100%)',
            backgroundSize: '200% 100%',
            color: '#1E293B',
            fontWeight: 600,
            fontSize: '0.9375rem',
            textTransform: 'none',
            boxShadow: '0 4px 20px rgba(212, 175, 55, 0.3)',
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundPosition: '100% 0',
              transform: 'translateY(-2px)',
              boxShadow: '0 6px 30px rgba(212, 175, 55, 0.5)',
            },
            '&:active': {
              transform: 'translateY(0)',
            },
            '&:disabled': {
              background: 'rgba(100, 116, 139, 0.3)',
              color: 'rgba(248, 250, 252, 0.3)',
              boxShadow: 'none',
            },
          }}
        >
          {isLoading ? (locale === 'fr' ? 'Création en cours...' : 'Creating...') : t('event.createButton')}
        </Button>
      </Box>
    </LocalizationProvider>
  );
}
