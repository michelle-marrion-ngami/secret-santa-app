import { redirect } from 'next/navigation';
import { getTranslations, getLocale } from 'next-intl/server';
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
  const locale = await getLocale();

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
    <div className="min-h-screen">
      {/* Header */}
      <header className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🎅</span>
          <div>
            <h1 className="title-script text-2xl text-santa-cream">{event.name}</h1>
            <p className="text-santa-cream/50 text-sm">{participant.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher currentLocale={locale} />
          <LogoutButton />
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto p-4">
        <ParticipantDashboard
          participant={participant}
          event={event}
          allParticipants={event.participants}
        />
      </main>
    </div>
  );
}
