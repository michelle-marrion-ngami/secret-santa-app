import { nanoid } from 'nanoid';
import { cookies } from 'next/headers';
import prisma from './prisma';

// Durée de validité du magic token (30 jours)
export const MAGIC_TOKEN_EXPIRY_DAYS = 30;

// Durée de la session (90 jours pour admins, 30 jours pour participants)
export const SESSION_EXPIRY_DAYS_ADMIN = 90;
export const SESSION_EXPIRY_DAYS_PARTICIPANT = 30;

// Domaines email autorisés
export const ALLOWED_EMAIL_DOMAINS = ['aglgroup.com', 'gmail.com'];

/**
 * Vérifie si un email est dans un domaine autorisé
 */
export function isEmailDomainAllowed(email: string, allowedDomains: string[] = ALLOWED_EMAIL_DOMAINS): boolean {
  const domain = email.split('@')[1]?.toLowerCase();
  return allowedDomains.some(d => d.toLowerCase() === domain);
}

/**
 * Génère un nouveau magic token
 */
export function generateMagicToken(): string {
  return nanoid(32);
}

/**
 * Génère un token de session
 */
export function generateSessionToken(): string {
  return nanoid(64);
}

/**
 * Calcule la date d'expiration du magic token
 */
export function getMagicTokenExpiry(): Date {
  const expiry = new Date();
  expiry.setDate(expiry.getDate() + MAGIC_TOKEN_EXPIRY_DAYS);
  return expiry;
}

/**
 * Calcule la date d'expiration de la session
 */
export function getSessionExpiry(isAdmin: boolean): Date {
  const expiry = new Date();
  const days = isAdmin ? SESSION_EXPIRY_DAYS_ADMIN : SESSION_EXPIRY_DAYS_PARTICIPANT;
  expiry.setDate(expiry.getDate() + days);
  return expiry;
}

/**
 * Crée une session pour un participant
 */
export async function createSession(participantId: string, isAdmin: boolean): Promise<string> {
  const token = generateSessionToken();
  const expiresAt = getSessionExpiry(isAdmin);

  await prisma.session.create({
    data: {
      participantId,
      token,
      expiresAt,
    },
  });

  return token;
}

/**
 * Vérifie et récupère la session courante
 */
export async function getCurrentSession() {
  const cookieStore = cookies();
  const sessionToken = cookieStore.get('session')?.value;

  if (!sessionToken) {
    return null;
  }

  const session = await prisma.session.findUnique({
    where: { token: sessionToken },
  });

  if (!session || session.expiresAt < new Date()) {
    // Session expirée ou invalide
    if (session) {
      await prisma.session.delete({ where: { id: session.id } });
    }
    return null;
  }

  return session;
}

/**
 * Récupère le participant courant depuis la session
 */
export async function getCurrentParticipant() {
  const session = await getCurrentSession();

  if (!session) {
    return null;
  }

  const participant = await prisma.participant.findUnique({
    where: { id: session.participantId },
    include: {
      event: true,
      assignedTo: {
        include: {
          wishlistItems: true,
        },
      },
      wishlistItems: true,
    },
  });

  return participant;
}

/**
 * Vérifie un magic token et retourne le participant associé
 */
export async function verifyMagicToken(token: string) {
  const participant = await prisma.participant.findUnique({
    where: { magicToken: token },
    include: {
      event: true,
    },
  });

  if (!participant) {
    return { valid: false, error: 'invalid' as const };
  }

  if (participant.tokenExpiresAt < new Date()) {
    return { valid: false, error: 'expired' as const };
  }

  return { valid: true, participant };
}

/**
 * Régénère le magic token d'un participant
 */
export async function regenerateMagicToken(participantId: string): Promise<string> {
  const newToken = generateMagicToken();
  
  await prisma.participant.update({
    where: { id: participantId },
    data: {
      magicToken: newToken,
      tokenExpiresAt: getMagicTokenExpiry(),
    },
  });

  return newToken;
}

/**
 * Déconnecte l'utilisateur (supprime la session)
 */
export async function logout() {
  const cookieStore = cookies();
  const sessionToken = cookieStore.get('session')?.value;

  if (sessionToken) {
    await prisma.session.deleteMany({
      where: { token: sessionToken },
    });
  }
}
