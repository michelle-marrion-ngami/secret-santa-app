import { Box, Container, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Link from 'next/link';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { CreateEventForm } from '@/components/CreateEventForm';

export default async function CreatePage() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box
        component="header"
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box
          component={Link}
          href="/"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            color: 'rgba(248, 250, 252, 0.7)',
            textDecoration: 'none',
            transition: 'color 0.2s',
            '&:hover': {
              color: '#F8FAFC',
            },
          }}
        >
          <ArrowBackIcon sx={{ fontSize: 16 }} />
          <Typography sx={{ fontSize: '0.875rem' }}>Retour</Typography>
        </Box>
        <LanguageSwitcher />
      </Box>

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
        }}
      >
        <Container maxWidth="sm">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography sx={{ fontSize: '3.5rem', mb: 3 }}>🎄</Typography>
            <Typography
              variant="h4"
              sx={{
                fontFamily: '"Playfair Display", serif',
                color: '#F8FAFC',
                mb: 1,
              }}
            >
              Créer votre Secret Santa
            </Typography>
            <Typography sx={{ color: 'rgba(248, 250, 252, 0.7)' }}>
              Organisez un échange de cadeaux mémorable
            </Typography>
          </Box>

          <Box
            sx={{
              background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              borderRadius: 2,
              p: 4,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
            }}
          >
            <CreateEventForm />
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
