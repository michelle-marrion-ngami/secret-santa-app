import { createTheme } from '@mui/material/styles';

// Palette Saint-Sylvestre (New Year's Eve)
// Midnight Blue + Champagne Gold + Fireworks Accents
export const newYearTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#0F172A',      // Midnight blue profond
      light: '#1E293B',     // Midnight plus clair
      dark: '#020617',      // Presque noir
      contrastText: '#F8FAFC',
    },
    secondary: {
      main: '#D4AF37',      // Champagne gold
      light: '#F4E4BA',     // Champagne clair
      dark: '#B8941F',      // Or profond
      contrastText: '#1E293B',
    },
    background: {
      default: '#0F172A',   // Midnight blue
      paper: '#1E293B',     // Slightly lighter
    },
    text: {
      primary: '#F8FAFC',   // Off-white
      secondary: '#CBD5E1', // Light gray
      disabled: '#64748B',  // Muted gray
    },
    divider: 'rgba(212, 175, 55, 0.2)', // Subtle gold divider
    error: {
      main: '#EF4444',
      light: '#FCA5A5',
      dark: '#B91C1C',
    },
    warning: {
      main: '#F59E0B',
      light: '#FCD34D',
      dark: '#D97706',
    },
    info: {
      main: '#3B82F6',
      light: '#93C5FD',
      dark: '#1D4ED8',
    },
    success: {
      main: '#10B981',
      light: '#6EE7B7',
      dark: '#047857',
    },
  },
  typography: {
    fontFamily: '"Montserrat", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 700,
      fontSize: '3.5rem',
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
    },
    h2: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 600,
      fontSize: '2.5rem',
      letterSpacing: '-0.01em',
      lineHeight: 1.3,
    },
    h3: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 600,
      fontSize: '2rem',
      lineHeight: 1.4,
    },
    h4: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
    },
    h5: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.5,
    },
    h6: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 600,
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body1: {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    button: {
      fontFamily: '"Montserrat", sans-serif',
      fontWeight: 600,
      textTransform: 'none', // Modern, not all caps
      fontSize: '0.9375rem',
    },
    caption: {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '0.75rem',
      lineHeight: 1.5,
    },
    overline: {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '0.75rem',
      lineHeight: 1.5,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          fontSize: '0.9375rem',
          fontWeight: 600,
        },
        contained: {
          background: 'linear-gradient(135deg, #D4AF37 0%, #F4E4BA 50%, #D4AF37 100%)',
          backgroundSize: '200% 100%',
          boxShadow: '0 4px 20px rgba(212, 175, 55, 0.3)',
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
          },
        },
        outlined: {
          borderColor: '#D4AF37',
          color: '#D4AF37',
          '&:hover': {
            borderColor: '#F4E4BA',
            backgroundColor: 'rgba(212, 175, 55, 0.1)',
          },
        },
        text: {
          color: '#D4AF37',
          '&:hover': {
            backgroundColor: 'rgba(212, 175, 55, 0.1)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s ease',
            '& fieldset': {
              borderColor: 'rgba(212, 175, 55, 0.3)',
              transition: 'border-color 0.3s ease',
            },
            '&:hover fieldset': {
              borderColor: '#D4AF37',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#D4AF37',
              boxShadow: '0 0 0 3px rgba(212, 175, 55, 0.1)',
            },
            '&.Mui-error fieldset': {
              borderColor: '#EF4444',
            },
          },
          '& .MuiInputLabel-root': {
            color: '#CBD5E1',
            '&.Mui-focused': {
              color: '#D4AF37',
            },
            '&.Mui-error': {
              color: '#EF4444',
            },
          },
          '& .MuiInputBase-input': {
            color: '#F8FAFC',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
          borderRadius: 16,
          border: '1px solid rgba(212, 175, 55, 0.2)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.3s ease',
          '&:hover': {
            borderColor: 'rgba(212, 175, 55, 0.4)',
            boxShadow: '0 12px 48px rgba(0, 0, 0, 0.4)',
          },
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '24px',
          '&:last-child': {
            paddingBottom: '24px',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
        },
        filled: {
          backgroundColor: 'rgba(212, 175, 55, 0.2)',
          color: '#F4E4BA',
          border: '1px solid rgba(212, 175, 55, 0.3)',
        },
        outlined: {
          borderColor: 'rgba(212, 175, 55, 0.5)',
          color: '#D4AF37',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
          borderRadius: 16,
          border: '1px solid rgba(212, 175, 55, 0.2)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.5)',
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          '& .MuiTabs-indicator': {
            backgroundColor: '#D4AF37',
            height: 3,
            borderRadius: '3px 3px 0 0',
          },
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.9375rem',
          color: '#CBD5E1',
          transition: 'all 0.3s ease',
          '&:hover': {
            color: '#F4E4BA',
            backgroundColor: 'rgba(212, 175, 55, 0.1)',
          },
          '&.Mui-selected': {
            color: '#D4AF37',
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: '#CBD5E1',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: 'rgba(212, 175, 55, 0.1)',
            color: '#D4AF37',
          },
        },
      },
    },
    MuiList: {
      styleOverrides: {
        root: {
          padding: '8px',
        },
      },
    },
    MuiListItem: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          marginBottom: '4px',
          '&:hover': {
            backgroundColor: 'rgba(212, 175, 55, 0.05)',
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: '1px solid',
        },
        filledSuccess: {
          backgroundColor: 'rgba(16, 185, 129, 0.2)',
          border: '1px solid rgba(16, 185, 129, 0.4)',
        },
        filledError: {
          backgroundColor: 'rgba(239, 68, 68, 0.2)',
          border: '1px solid rgba(239, 68, 68, 0.4)',
        },
        filledWarning: {
          backgroundColor: 'rgba(245, 158, 11, 0.2)',
          border: '1px solid rgba(245, 158, 11, 0.4)',
        },
        filledInfo: {
          backgroundColor: 'rgba(59, 130, 246, 0.2)',
          border: '1px solid rgba(59, 130, 246, 0.4)',
        },
      },
    },
    MuiCircularProgress: {
      styleOverrides: {
        root: {
          color: '#D4AF37',
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(212, 175, 55, 0.2)',
          borderRadius: 4,
        },
        bar: {
          backgroundColor: '#D4AF37',
          borderRadius: 4,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#1E293B',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          borderRadius: 8,
          fontSize: '0.875rem',
          padding: '8px 12px',
        },
        arrow: {
          color: '#1E293B',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(212, 175, 55, 0.2)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        elevation1: {
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
        },
        elevation2: {
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.25)',
        },
        elevation3: {
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
        },
      },
    },
  },
});

// Couleurs d'accents pour les feux d'artifice et animations
export const fireworkColors = {
  sparkle: '#FFD700',   // Or étincelant
  pink: '#FF6B9D',      // Rose feu d'artifice
  teal: '#4ECDC4',      // Turquoise
  purple: '#A78BFA',    // Violet
  orange: '#FFA500',    // Orange
};

// Export du thème par défaut
export default newYearTheme;
