import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentParticipant, regenerateMagicToken } from '@/lib/auth';
import { sendInviteEmail } from '@/lib/email';

export async function POST(
  request: NextRequest,
  { params }: { params: { eventId: string; participantId: string } }
) {
  try {
    const currentParticipant = await getCurrentParticipant();

    if (!currentParticipant) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    // Vérifier que c'est un admin de cet événement
    if (
      currentParticipant.eventId !== params.eventId ||
      (currentParticipant.role !== 'SUPER_ADMIN' && currentParticipant.role !== 'ADMIN')
    ) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 403 });
    }

    const { locale } = await request.json();

    // Récupérer le participant et l'événement
    const participant = await prisma.participant.findUnique({
      where: { id: params.participantId },
      include: { event: true },
    });

    if (!participant || participant.eventId !== params.eventId) {
      return NextResponse.json({ error: 'Participant non trouvé' }, { status: 404 });
    }

    // Régénérer le token
    const newToken = await regenerateMagicToken(participant.id);

    // Envoyer l'email
    await sendInviteEmail({
      to: participant.email,
      participantName: participant.name,
      eventName: participant.event.name,
      magicToken: newToken,
      locale: locale || 'fr',
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error resending invite:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
