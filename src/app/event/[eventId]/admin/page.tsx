import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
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
  const locale = await getLocale();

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
    <div className="min-h-screen">
      {/* Header */}
      <header className="p-4 flex items-center justify-between border-b border-santa-gold/20">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🎅</span>
          <div>
            <h1 className="title-script text-2xl text-santa-cream">{event.name}</h1>
            <p className="text-santa-gold text-sm">
              {participant.role === 'SUPER_ADMIN' ? 'Super Admin' : 'Admin'} • {participant.name}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher currentLocale={locale} />
          <LogoutButton />
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto p-4">
        <AdminDashboard
          event={event}
          currentParticipant={participant}
          locale={locale}
        />
      </main>
    </div>
  );
}
