import { redirect } from 'next/navigation';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import GroupIcon from '@mui/icons-material/Group';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { getCurrentParticipant } from '@/lib/auth';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { LoginForm } from '@/components/LoginForm';

export default async function HomePage() {
  // Vérifier si l'utilisateur est déjà connecté
  const participant = await getCurrentParticipant();

  if (participant) {
    // Rediriger vers le dashboard approprié
    if (participant.role === 'SUPER_ADMIN' || participant.role === 'ADMIN') {
      redirect(`/event/${participant.eventId}/admin`);
    } else {
      redirect(`/event/${participant.eventId}`);
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box
        component="header"
        sx={{
          p: 2,
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <LanguageSwitcher />
      </Box>

      {/* Main content */}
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
          {/* Logo / Title */}
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              sx={{
                fontSize: '4rem',
                mb: 3,
                animation: 'float 3s ease-in-out infinite',
                '@keyframes float': {
                  '0%, 100%': { transform: 'translateY(0px)' },
                  '50%': { transform: 'translateY(-10px)' },
                },
              }}
            >
              🎅
            </Typography>
            <Typography
              variant="h1"
              sx={{
                fontFamily: '"Great Vibes", cursive',
                fontSize: '3.5rem',
                color: '#F8FAFC',
                mb: 1,
                textShadow: '0 2px 20px rgba(212, 175, 55, 0.3)',
              }}
            >
              Secret Santa
            </Typography>
            <Typography
              sx={{
                fontFamily: '"Playfair Display", serif',
                color: '#D4AF37',
                fontSize: '0.875rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
              }}
            >
              Amis Invisibles
            </Typography>
          </Box>

          {/* Login Card */}
          <Card
            sx={{
              background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
              mb: 4,
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  color: '#F8FAFC',
                  textAlign: 'center',
                  mb: 1,
                }}
              >
                Connexion
              </Typography>
              <Typography
                sx={{
                  color: 'rgba(248, 250, 252, 0.7)',
                  textAlign: 'center',
                  mb: 4,
                }}
              >
                Entrez votre email professionnel pour recevoir votre lien d'accès
              </Typography>

              <LoginForm />
            </CardContent>
          </Card>

          {/* Features */}
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <FeatureCard
                icon={<CardGiftcardIcon />}
                title="Tirage équitable"
                description="Algorithme aléatoire"
              />
            </Grid>
            <Grid item xs={6}>
              <FeatureCard icon={<GroupIcon />} title="Facile à gérer" description="Invitez par email" />
            </Grid>
            <Grid item xs={6}>
              <FeatureCard icon={<AutoAwesomeIcon />} title="Listes de souhaits" description="Partagez vos envies" />
            </Grid>
            <Grid item xs={6}>
              <FeatureCard icon={<VisibilityIcon />} title="Vue admin" description="Suivez les tirages" />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          p: 2,
          textAlign: 'center',
          color: 'rgba(248, 250, 252, 0.4)',
          fontSize: '0.875rem',
        }}
      >
        Made with ❤️ for AGL Group
      </Box>
    </Box>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card
      sx={{
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(212, 175, 55, 0.1)',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        '&:hover': {
          background: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Box sx={{ color: '#D4AF37', mb: 1.5, display: 'flex', justifyContent: 'center' }}>{icon}</Box>
        <Typography sx={{ color: '#F8FAFC', fontWeight: 500, fontSize: '0.875rem', mb: 0.5 }}>{title}</Typography>
        <Typography sx={{ color: 'rgba(248, 250, 252, 0.5)', fontSize: '0.75rem' }}>{description}</Typography>
      </CardContent>
    </Card>
  );
}
