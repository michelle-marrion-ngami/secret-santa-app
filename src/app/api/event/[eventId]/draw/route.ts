import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentParticipant } from '@/lib/auth';
import { performDraw } from '@/lib/draw';
import { sendDrawNotificationEmail } from '@/lib/email';

export async function POST(
  request: NextRequest,
  { params }: { params: { eventId: string } }
) {
  try {
    const currentParticipant = await getCurrentParticipant();

    if (!currentParticipant) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    if (
      currentParticipant.eventId !== params.eventId ||
      (currentParticipant.role !== 'SUPER_ADMIN' && currentParticipant.role !== 'ADMIN')
    ) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 403 });
    }

    const event = await prisma.event.findUnique({
      where: { id: params.eventId },
    });

    if (!event) {
      return NextResponse.json({ error: 'Événement non trouvé' }, { status: 404 });
    }

    if (event.drawCompleted) {
      return NextResponse.json({ error: 'Le tirage a déjà été effectué' }, { status: 400 });
    }

    const { locale } = await request.json();

    try {
      await performDraw(params.eventId);
    } catch (error) {
      console.error('Draw error:', error);
      return NextResponse.json({ 
        error: error instanceof Error ? error.message : 'Erreur lors du tirage' 
      }, { status: 400 });
    }

    const participants = await prisma.participant.findMany({
      where: { eventId: params.eventId },
      include: { assignedTo: true },
    });

    const emailPromises = participants.map((p) => {
      if (p.assignedTo) {
        return sendDrawNotificationEmail({
          to: p.email,
          participantName: p.name,
          assignedToName: p.assignedTo.name,
          eventName: event.name,
          magicToken: p.magicToken,
          locale: locale || 'fr',
        });
      }
      return Promise.resolve();
    });

    await Promise.all(emailPromises);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error during draw:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
