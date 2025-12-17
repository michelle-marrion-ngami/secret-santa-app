import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { getTranslations } from 'next-intl/server';
import { verifyMagicToken, createSession } from '@/lib/auth';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { AlertCircle, ArrowRight } from 'lucide-react';

interface JoinPageProps {
  params: { token: string };
}

export default async function JoinPage({ params }: JoinPageProps) {
  const { token } = params;
  const t = await getTranslations('auth');

  // Vérifier le token
  const result = await verifyMagicToken(token);

  if (!result.valid) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="card max-w-md w-full text-center">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="title-display text-2xl text-santa-cream mb-2">
            {result.error === 'expired' ? t('tokenExpired') : t('tokenInvalid')}
          </h1>
          <p className="text-santa-cream/70 mb-6">
            {result.error === 'expired' 
              ? t('tokenExpired')
              : t('tokenInvalid')
            }
          </p>
          <Link href="/" className="btn-primary inline-flex items-center gap-2">
            {t('requestNewLink')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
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
  const cookieStore = cookies();
  cookieStore.set('session', sessionToken, {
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
