import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentParticipant, generateMagicToken, getMagicTokenExpiry, isEmailDomainAllowed } from '@/lib/auth';
import { sendInviteEmail } from '@/lib/email';

export async function POST(
  request: NextRequest,
  { params }: { params: { eventId: string } }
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

    const { name, email, role, locale } = await request.json();

    if (!name || !email) {
      return NextResponse.json({ error: 'Nom et email requis' }, { status: 400 });
    }

    // Vérifier le domaine email
    const event = await prisma.event.findUnique({
      where: { id: params.eventId },
    });

    if (!event) {
      return NextResponse.json({ error: 'Événement non trouvé' }, { status: 404 });
    }

    if (!isEmailDomainAllowed(email, event.allowedDomains)) {
      return NextResponse.json({ error: 'Domaine email non autorisé' }, { status: 400 });
    }

    // Vérifier si le participant existe déjà
    const existing = await prisma.participant.findFirst({
      where: {
        eventId: params.eventId,
        email: email.toLowerCase(),
      },
    });

    if (existing) {
      return NextResponse.json({ error: 'Ce participant existe déjà' }, { status: 400 });
    }

    // Créer le participant
    const magicToken = generateMagicToken();
    const participant = await prisma.participant.create({
      data: {
        eventId: params.eventId,
        name,
        email: email.toLowerCase(),
        role: role === 'ADMIN' ? 'ADMIN' : 'PARTICIPANT',
        magicToken,
        tokenExpiresAt: getMagicTokenExpiry(),
      },
    });

    // Envoyer l'email d'invitation
    await sendInviteEmail({
      to: participant.email,
      participantName: participant.name,
      eventName: event.name,
      magicToken,
      locale: locale || 'fr',
    });

    return NextResponse.json(participant);
  } catch (error) {
    console.error('Error adding participant:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
