import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentParticipant } from '@/lib/auth';

export async function DELETE(
  request: NextRequest,
  { params }: { params: { eventId: string; exclusionId: string } }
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

    const event = await prisma.event.findUnique({ where: { id: params.eventId } });
    if (event?.drawCompleted) {
      return NextResponse.json({ error: 'Tirage déjà effectué' }, { status: 400 });
    }

    await prisma.exclusion.delete({ where: { id: params.exclusionId } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
