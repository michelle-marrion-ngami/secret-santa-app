import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentParticipant } from '@/lib/auth';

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

    const { participantId, excludedParticipantId } = await request.json();

    if (!participantId || !excludedParticipantId || participantId === excludedParticipantId) {
      return NextResponse.json({ error: 'Données invalides' }, { status: 400 });
    }

    const event = await prisma.event.findUnique({ where: { id: params.eventId } });
    if (event?.drawCompleted) {
      return NextResponse.json({ error: 'Tirage déjà effectué' }, { status: 400 });
    }

    const exclusion = await prisma.exclusion.create({
      data: { eventId: params.eventId, participantId, excludedParticipantId },
      include: { participant: true, excludedParticipant: true },
    });

    return NextResponse.json(exclusion);
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
