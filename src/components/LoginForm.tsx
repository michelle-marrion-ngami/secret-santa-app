'use client';

import { useState } from 'react';
import {
  TextField,
  Button,
  Alert,
  CircularProgress,
  InputAdornment,
  Box,
  Typography,
} from '@mui/material';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useTranslations } from '@/context/LocaleContext';

type FormState = 'idle' | 'loading' | 'success' | 'error';

/**
 * LoginForm - Formulaire de connexion par magic link
 *
 * Migré vers Material-UI avec :
 * - MUI TextField avec validation
 * - MUI Button avec loading state
 * - MUI Alert pour les erreurs
 * - MUI CircularProgress
 * - Thème Saint-Sylvestre
 */
export function LoginForm() {
  const t = useTranslations('auth');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<FormState>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setState('loading');

    try {
      const response = await fetch('/api/auth/request-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || t('error'));
        setState('error');
        return;
      }

      setState('success');
    } catch {
      setError(t('error'));
      setState('error');
    }
  };

  // État de succès - Email envoyé
  if (state === 'success') {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Box
          sx={{
            width: 64,
            height: 64,
            backgroundColor: 'rgba(16, 185, 129, 0.2)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 2,
          }}
        >
          <CheckCircleIcon sx={{ fontSize: 32, color: '#10B981' }} />
        </Box>
        <Typography
          variant="h5"
          sx={{
            fontFamily: '"Playfair Display", serif',
            color: '#F8FAFC',
            mb: 1,
          }}
        >
          {t('magicLinkSent')}
        </Typography>
        <Typography sx={{ color: 'rgba(248, 250, 252, 0.7)', mb: 2 }}>
          {t('magicLinkSentDesc')}
        </Typography>
        <Typography sx={{ color: 'rgba(248, 250, 252, 0.5)', fontSize: '0.875rem' }}>
          {t('checkSpam')}
        </Typography>
      </Box>
    );
  }

  // Formulaire de connexion
  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography
          component="label"
          htmlFor="email"
          sx={{
            display: 'block',
            color: '#D4AF37', // Champagne gold
            fontSize: '0.875rem',
            mb: 1,
            fontWeight: 500,
          }}
        >
          {t('email')}
        </Typography>
        <TextField
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('emailPlaceholder')}
          required
          fullWidth
          disabled={state === 'loading'}
          inputProps={{
            pattern: '.*@(aglgroup\\.com|gmail\\.com)$',
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MailOutlineIcon sx={{ color: 'rgba(248, 250, 252, 0.4)' }} />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              '& fieldset': {
                borderColor: 'rgba(212, 175, 55, 0.3)',
              },
              '&:hover fieldset': {
                borderColor: '#D4AF37',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#D4AF37',
              },
            },
            '& .MuiInputBase-input': {
              color: '#F8FAFC',
            },
          }}
        />
        <Typography
          sx={{
            color: 'rgba(248, 250, 252, 0.4)',
            fontSize: '0.75rem',
            mt: 1,
          }}
        >
          {t('invalidDomain')}
        </Typography>
      </Box>

      {/* Message d'erreur */}
      {state === 'error' && error && (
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

      {/* Bouton de soumission */}
      <Button
        type="submit"
        variant="contained"
        fullWidth
        disabled={
          state === 'loading' ||
          (!email.endsWith('@aglgroup.com') && !email.endsWith('@gmail.com'))
        }
        startIcon={
          state === 'loading' ? (
            <CircularProgress size={16} sx={{ color: '#D4AF37' }} />
          ) : (
            <SendIcon />
          )
        }
        sx={{
          py: 1.5,
          background: state === 'loading'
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
        {state === 'loading' ? '...' : t('sendMagicLink')}
      </Button>
    </Box>
  );
}
