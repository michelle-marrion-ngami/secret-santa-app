import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { isEmailDomainAllowed, regenerateMagicToken } from '@/lib/auth';
import { sendMagicLinkEmail } from '@/lib/email';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email requis' },
        { status: 400 }
      );
    }

    // Vérifier le domaine
    if (!isEmailDomainAllowed(email)) {
      return NextResponse.json(
        { error: 'Seules les adresses @aglgroup.com sont autorisées' },
        { status: 400 }
      );
    }

    // Chercher le participant
    const participant = await prisma.participant.findFirst({
      where: { 
        email: email.toLowerCase(),
      },
      include: {
        event: true,
      },
    });

    if (!participant) {
      // Ne pas révéler si l'email existe ou non (sécurité)
      // Mais on simule un succès
      return NextResponse.json({ 
        success: true,
        message: 'Si cet email est enregistré, vous recevrez un lien.' 
      });
    }

    // Régénérer le token
    const newToken = await regenerateMagicToken(participant.id);

    // Récupérer la locale depuis les cookies
    const cookieStore = cookies();
    const locale = (cookieStore.get('locale')?.value || 'fr') as 'fr' | 'en';

    // Envoyer l'email
    await sendMagicLinkEmail({
      to: participant.email,
      participantName: participant.name,
      magicToken: newToken,
      locale,
    });

    return NextResponse.json({ 
      success: true,
      message: 'Lien envoyé par email' 
    });

  } catch (error) {
    console.error('Error requesting magic link:', error);
    return NextResponse.json(
      { error: 'Erreur lors de l\'envoi du lien' },
      { status: 500 }
    );
  }
}
