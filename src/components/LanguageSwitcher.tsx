'use client';

import { useTransition } from 'react';
import { ToggleButtonGroup, ToggleButton, Box, CircularProgress } from '@mui/material';
import { useLocale, useSetLocale } from '@/context/LocaleContext';

const locales = [
  { code: 'fr' as const, label: 'FR', flag: '🇫🇷' },
  { code: 'en' as const, label: 'EN', flag: '🇬🇧' },
];

/**
 * LanguageSwitcher - Sélecteur de langue
 *
 * Migré vers Material-UI avec :
 * - MUI ToggleButtonGroup
 * - Intégration LocaleContext
 * - Thème Saint-Sylvestre
 */
export function LanguageSwitcher() {
  const locale = useLocale();
  const setLocale = useSetLocale();
  const [isPending, startTransition] = useTransition();

  const handleChange = (_event: React.MouseEvent<HTMLElement>, newLocale: 'fr' | 'en' | null) => {
    if (newLocale && newLocale !== locale) {
      startTransition(() => {
        setLocale(newLocale);
      });
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      <ToggleButtonGroup
        value={locale}
        exclusive
        onChange={handleChange}
        disabled={isPending}
        sx={{
          backgroundColor: 'rgba(0, 0, 0, 0.2)',
          borderRadius: '999px',
          p: 0.5,
          '& .MuiToggleButtonGroup-grouped': {
            border: 'none',
            borderRadius: '999px !important',
            mx: 0.25,
            px: 1.5,
            py: 0.75,
            fontSize: '0.875rem',
            fontWeight: 500,
            textTransform: 'none',
            transition: 'all 0.2s ease',
            '&.Mui-selected': {
              backgroundColor: '#D4AF37', // Champagne gold
              color: '#4A0A1D', // Deep red
              '&:hover': {
                backgroundColor: '#F4E4BA', // Light champagne
              },
            },
            '&:not(.Mui-selected)': {
              color: 'rgba(248, 250, 252, 0.7)', // santa-cream/70
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: '#F8FAFC', // santa-cream
              },
            },
            '&.Mui-disabled': {
              opacity: 0.5,
            },
          },
        }}
      >
        {locales.map((loc) => (
          <ToggleButton
            key={loc.code}
            value={loc.code}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.75,
            }}
          >
            <span>{loc.flag}</span>
            <span>{loc.label}</span>
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      {/* Loading indicator pendant la transition */}
      {isPending && (
        <CircularProgress
          size={16}
          sx={{
            position: 'absolute',
            right: -24,
            color: '#D4AF37',
          }}
        />
      )}
    </Box>
  );
}
