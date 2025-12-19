import { redirect } from 'next/navigation';
import { Box, Typography } from '@mui/material';
import { getCurrentParticipant } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ParticipantDashboard } from '@/components/ParticipantDashboard';
import { LogoutButton } from '@/components/LogoutButton';

interface EventPageProps {
  params: { eventId: string };
}

export default async function EventPage({ params }: EventPageProps) {
  const participant = await getCurrentParticipant();

  if (!participant) {
    redirect('/');
  }

  // Vérifier que le participant appartient à cet événement
  if (participant.eventId !== params.eventId) {
    redirect('/');
  }

  // Récupérer l'événement avec tous les participants et leurs wishlists
  const event = await prisma.event.findUnique({
    where: { id: params.eventId },
    include: {
      participants: {
        include: {
          wishlistItems: {
            orderBy: { priority: 'desc' },
          },
        },
      },
    },
  });

  if (!event) {
    redirect('/');
  }

  // Si c'est un admin, rediriger vers la page admin
  if (participant.role === 'SUPER_ADMIN' || participant.role === 'ADMIN') {
    redirect(`/event/${params.eventId}/admin`);
  }

  return (
    <Box sx={{ minHeight: '100vh' }}>
      {/* Header */}
      <Box
        component="header"
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography sx={{ fontSize: '2rem' }}>🎅</Typography>
          <Box>
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Great Vibes", cursive',
                color: '#F8FAFC',
              }}
            >
              {event.name}
            </Typography>
            <Typography sx={{ color: 'rgba(248, 250, 252, 0.5)', fontSize: '0.875rem', mt: 0.5 }}>
              {participant.name}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <LanguageSwitcher />
          <LogoutButton />
        </Box>
      </Box>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          maxWidth: '1000px',
          mx: 'auto',
          p: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <ParticipantDashboard participant={participant} event={event} allParticipants={event.participants} />
      </Box>
    </Box>
  );
}
