import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import prisma from '@/lib/prisma';

export async function POST() {
  try {
    const cookieStore = cookies();
    const sessionToken = cookieStore.get('session')?.value;

    if (sessionToken) {
      // Supprimer la session de la base de données
      await prisma.session.deleteMany({
        where: { token: sessionToken },
      });
    }

    // Supprimer le cookie
    cookieStore.delete('session');

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json({ success: true });
  }
}error('Logout error:', error);
    return NextResponse.json({ success: true });
  }
}error('Logout error:', error);
    return NextResponse.json({ success: true }); // On retourne success même en cas d'erreur
  }
}
