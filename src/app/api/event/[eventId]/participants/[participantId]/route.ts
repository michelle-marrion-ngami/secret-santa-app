import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentParticipant } from '@/lib/auth';

export async function DELETE(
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

    // Vérifier que l'événement n'a pas encore été tiré
    const event = await prisma.event.findUnique({
      where: { id: params.eventId },
    });

    if (event?.drawCompleted) {
      return NextResponse.json({ error: 'Impossible de supprimer après le tirage' }, { status: 400 });
    }

    // Supprimer le participant
    await prisma.participant.delete({
      where: { id: params.participantId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting participant:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
