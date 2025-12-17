import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentParticipant } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const currentParticipant = await getCurrentParticipant();

    if (!currentParticipant) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const { title, description, link } = await request.json();

    if (!title) {
      return NextResponse.json({ error: 'Titre requis' }, { status: 400 });
    }

    const item = await prisma.wishlistItem.create({
      data: {
        participantId: currentParticipant.id,
        title,
        description: description || null,
        link: link || null,
      },
    });

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error adding wishlist item:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
