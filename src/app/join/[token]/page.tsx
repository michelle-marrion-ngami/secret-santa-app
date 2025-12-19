import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { Box, Container, Typography, Card, CardContent, Button } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { verifyMagicToken, createSession } from '@/lib/auth';
import prisma from '@/lib/prisma';
import Link from 'next/link';

interface JoinPageProps {
  params: { token: string };
}

export default async function JoinPage({ params }: JoinPageProps) {
  const { token } = params;

  // Vérifier le token
  const result = await verifyMagicToken(token);

  if (!result.valid) {
    const errorMessage =
      result.error === 'expired'
        ? 'Ce lien a expiré. Veuillez demander un nouveau lien.'
        : "Ce lien n'est pas valide.";

    return (
      <Box
        sx={{
          minHeight: '100vh',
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
            <CardContent sx={{ textAlign: 'center', py: 6 }}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  backgroundColor: 'rgba(239, 68, 68, 0.2)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                }}
              >
                <ErrorOutlineIcon sx={{ fontSize: 32, color: '#EF4444' }} />
              </Box>

              <Typography
                variant="h5"
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  color: '#F8FAFC',
                  mb: 2,
                }}
              >
                {errorMessage}
              </Typography>

              <Typography sx={{ color: 'rgba(248, 250, 252, 0.7)', mb: 4 }}>{errorMessage}</Typography>

              <Button
                component={Link}
                href="/"
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  textTransform: 'none',
                  background: 'linear-gradient(135deg, #D4AF37 0%, #F4E4BA 50%, #D4AF37 100%)',
                  backgroundSize: '200% 100%',
                  color: '#1E293B',
                  fontWeight: 600,
                  boxShadow: '0 4px 20px rgba(212, 175, 55, 0.3)',
                }}
              >
                Demander un nouveau lien
              </Button>
            </CardContent>
          </Card>
        </Container>
      </Box>
    );
  }

  const participant = result.participant!;
  const isAdmin = participant.role === 'SUPER_ADMIN' || participant.role === 'ADMIN';

  // Créer une session
  const sessionToken = await createSession(participant.id, isAdmin);

  // Marquer comme vu si c'est la première visite
  if (!participant.hasViewed) {
    await prisma.participant.update({
      where: { id: participant.id },
      data: {
        hasViewed: true,
        viewedAt: new Date(),
      },
    });
  }

  // Définir le cookie de session
  (await cookies()).set('session', sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: isAdmin ? 90 * 24 * 60 * 60 : 30 * 24 * 60 * 60, // 90 ou 30 jours
    path: '/',
  });

  // Rediriger vers la bonne page
  if (isAdmin) {
    redirect(`/event/${participant.eventId}/admin`);
  } else {
    redirect(`/event/${participant.eventId}`);
  }
}
