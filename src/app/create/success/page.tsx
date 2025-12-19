import { Box, Container, Typography, Card, CardContent } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EmailIcon from '@mui/icons-material/Email';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

interface SuccessPageProps {
  searchParams: { email?: string };
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const email = searchParams.email || '';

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
          <Card
            sx={{
              background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
            }}
          >
            <CardContent sx={{ py: 8, textAlign: 'center' }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  backgroundColor: 'rgba(16, 185, 129, 0.2)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 4,
                }}
              >
                <CheckCircleIcon sx={{ fontSize: 40, color: '#10B981' }} />
              </Box>

              <Typography
                variant="h4"
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  color: '#F8FAFC',
                  mb: 3,
                }}
              >
                Événement créé !
              </Typography>

              <Typography sx={{ color: 'rgba(248, 250, 252, 0.7)', mb: 4 }}>
                Votre Secret Santa a été créé avec succès.
              </Typography>

              <Box
                sx={{
                  backgroundColor: 'rgba(0, 0, 0, 0.2)',
                  borderRadius: 2,
                  p: 3,
                  mb: 4,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 2 }}>
                  <EmailIcon sx={{ color: '#D4AF37', fontSize: 20 }} />
                  <Typography sx={{ color: '#D4AF37', fontWeight: 500 }}>Vérifiez votre email</Typography>
                </Box>
                <Typography sx={{ color: 'rgba(248, 250, 252, 0.6)', fontSize: '0.875rem' }}>
                  Un lien d'accès a été envoyé à {email}
                </Typography>
              </Box>

              <Typography sx={{ color: 'rgba(248, 250, 252, 0.5)', fontSize: '0.875rem' }}>
                Cliquez sur le lien dans l'email pour accéder à votre tableau de bord et inviter des participants.
              </Typography>
            </CardContent>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}
