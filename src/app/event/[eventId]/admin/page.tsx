import { redirect } from 'next/navigation';
import { Box, Typography, Chip } from '@mui/material';
import { getCurrentParticipant } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { AdminDashboard } from '@/components/AdminDashboard';
import { LogoutButton } from '@/components/LogoutButton';

interface AdminPageProps {
  params: { eventId: string };
}

export default async function AdminPage({ params }: AdminPageProps) {
  const participant = await getCurrentParticipant();

  if (!participant) {
    redirect('/');
  }

  // Vérifier que le participant est admin de cet événement
  if (participant.eventId !== params.eventId) {
    redirect('/');
  }

  if (participant.role !== 'SUPER_ADMIN' && participant.role !== 'ADMIN') {
    redirect(`/event/${params.eventId}`);
  }

  // Récupérer l'événement avec tous les détails
  const event = await prisma.event.findUnique({
    where: { id: params.eventId },
    include: {
      participants: {
        include: {
          assignedTo: true,
          wishlistItems: {
            orderBy: { priority: 'desc' },
          },
        },
        orderBy: { createdAt: 'asc' },
      },
      exclusions: {
        include: {
          participant: true,
          excludedParticipant: true,
        },
      },
    },
  });

  if (!event) {
    redirect('/');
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
            <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
              <Chip
                label={participant.role === 'SUPER_ADMIN' ? 'Super Admin' : 'Admin'}
                size="small"
                sx={{
                  backgroundColor: 'rgba(212, 175, 55, 0.2)',
                  color: '#D4AF37',
                  fontSize: '0.75rem',
                  height: 24,
                }}
              />
              <Chip
                label={participant.name}
                size="small"
                sx={{
                  backgroundColor: 'rgba(100, 116, 139, 0.2)',
                  color: 'rgba(248, 250, 252, 0.7)',
                  fontSize: '0.75rem',
                  height: 24,
                }}
              />
            </Box>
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
          maxWidth: '1200px',
          mx: 'auto',
          p: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <AdminDashboard event={event} currentParticipant={participant} locale="fr" />
      </Box>
    </Box>
  );
}
