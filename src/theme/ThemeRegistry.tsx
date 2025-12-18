'use client';

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { newYearTheme } from './theme';

/**
 * ThemeRegistry - Client Component wrapper for Material-UI theme
 *
 * Provides Material-UI theme to the entire application with:
 * - New Year's Eve color palette (Midnight Blue + Champagne Gold)
 * - Custom typography (Montserrat + Playfair Display)
 * - Component style overrides
 * - CSS Baseline for consistent styling
 */
export function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={newYearTheme}>
      <CssBaseline enableColorScheme />
      {children}
    </ThemeProvider>
  );
}
