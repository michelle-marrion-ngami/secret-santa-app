'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import { useTranslations } from '@/context/LocaleContext';

/**
 * LogoutButton - Bouton de déconnexion
 *
 * Migré vers Material-UI avec :
 * - MUI Button component
 * - MUI Logout icon
 * - Thème Saint-Sylvestre
 */
export function LogoutButton() {
  const router = useRouter();
  const t = useTranslations('auth');

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  return (
    <Button
      onClick={handleLogout}
      startIcon={<LogoutIcon sx={{ fontSize: '1rem' }} />}
      sx={{
        color: 'rgba(248, 250, 252, 0.7)', // santa-cream/70
        fontSize: '0.875rem', // text-sm
        px: 1.5,
        py: 1,
        '&:hover': {
          color: '#F8FAFC', // santa-cream
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
        },
        textTransform: 'none',
        minWidth: 'auto',
        // Responsive: cacher le texte sur mobile
        '& .MuiButton-startIcon': {
          marginRight: { xs: 0, sm: 1 },
        },
        '& > span:not(.MuiButton-startIcon)': {
          display: { xs: 'none', sm: 'inline' },
        },
      }}
      title={t('logout')}
    >
      {t('logout')}
    </Button>
  );
}
