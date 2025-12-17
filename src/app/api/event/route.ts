import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { isEmailDomainAllowed, generateMagicToken, getMagicTokenExpiry } from '@/lib/auth';
import { sendInviteEmail } from '@/lib/email';
import { cookies } from 'next/headers';

// POST - Créer un événement
export async function POST(request: NextRequest) {
  try {
    const { name, description, giftDate, creatorName, creatorEmail } = await request.json();

    // Validations
    if (!name || !creatorName || !creatorEmail) {
      return NextResponse.json(
        { error: 'Nom de l\'événement, nom et email requis' },
        { status: 400 }
      );
    }

    if (!isEmailDomainAllowed(creatorEmail)) {
      return NextResponse.json(
        { error: 'Seules les adresses @aglgroup.com sont autorisées' },
        { status: 400 }
      );
    }

    // Créer l'événement
    const event = await prisma.event.create({
      data: {
        name,
        description: description || null,
        giftDate: giftDate ? new Date(giftDate) : null,
        allowedDomains: ['aglgroup.com'],
      },
    });

    // Créer le super admin (créateur)
    const magicToken = generateMagicToken();
    const creator = await prisma.participant.create({
      data: {
        eventId: event.id,
        name: creatorName,
        email: creatorEmail.toLowerCase(),
        role: 'SUPER_ADMIN',
        magicToken,
        tokenExpiresAt: getMagicTokenExpiry(),
      },
    });

    // Envoyer l'email d'invitation
    const cookieStore = cookies();
    const locale = (cookieStore.get('locale')?.value || 'fr') as 'fr' | 'en';

    await sendInviteEmail({
      to: creator.email,
      participantName: creator.name,
      eventName: event.name,
      magicToken,
      locale,
    });

    return NextResponse.json({
      event,
      creator: {
        id: creator.id,
        name: creator.name,
        email: creator.email,
      },
    });
  } catch (error) {
    console.error('Error creating event:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
