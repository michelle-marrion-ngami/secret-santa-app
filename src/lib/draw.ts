import prisma from './prisma';

interface Participant {
  id: string;
  name: string;
  email: string;
}

interface Exclusion {
  participantId: string;
  excludedParticipantId: string;
}

/**
 * Algorithme de tirage au sort Secret Santa
 * Utilise une approche de dérangement (permutation sans point fixe)
 * en respectant les exclusions définies
 */
export async function performDraw(eventId: string): Promise<boolean> {
  // Récupérer les participants et exclusions
  const participants = await prisma.participant.findMany({
    where: { eventId },
    select: { id: true, name: true, email: true },
  });

  const exclusions = await prisma.exclusion.findMany({
    where: { eventId },
    select: { participantId: true, excludedParticipantId: true },
  });

  if (participants.length < 2) {
    throw new Error('Il faut au moins 2 participants pour effectuer un tirage');
  }

  // Construire la matrice d'exclusions
  const exclusionMap = new Map<string, Set<string>>();
  
  for (const p of participants) {
    // Chaque participant ne peut pas se tirer lui-même
    exclusionMap.set(p.id, new Set([p.id]));
  }

  for (const e of exclusions) {
    const set = exclusionMap.get(e.participantId);
    if (set) {
      set.add(e.excludedParticipantId);
    }
  }

  // Tenter le tirage (plusieurs essais si nécessaire)
  const maxAttempts = 1000;
  let assignments: Map<string, string> | null = null;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    assignments = tryDraw(participants, exclusionMap);
    if (assignments) break;
  }

  if (!assignments) {
    throw new Error('Impossible de réaliser un tirage valide avec les exclusions définies');
  }

  // Sauvegarder les résultats
  const updatePromises = Array.from(assignments.entries()).map(([giverId, receiverId]) =>
    prisma.participant.update({
      where: { id: giverId },
      data: { assignedToId: receiverId },
    })
  );

  await Promise.all(updatePromises);

  // Marquer l'événement comme tiré
  await prisma.event.update({
    where: { id: eventId },
    data: {
      drawCompleted: true,
      drawCompletedAt: new Date(),
    },
  });

  return true;
}

/**
 * Tente un tirage aléatoire
 */
function tryDraw(
  participants: Participant[],
  exclusionMap: Map<string, Set<string>>
): Map<string, string> | null {
  const givers = [...participants];
  const receivers = [...participants];

  // Mélanger les receveurs
  shuffleArray(receivers);

  const assignments = new Map<string, string>();
  const usedReceivers = new Set<string>();

  for (const giver of givers) {
    const excluded = exclusionMap.get(giver.id) || new Set();
    
    // Trouver un receveur valide
    let found = false;
    for (const receiver of receivers) {
      if (!usedReceivers.has(receiver.id) && !excluded.has(receiver.id)) {
        assignments.set(giver.id, receiver.id);
        usedReceivers.add(receiver.id);
        found = true;
        break;
      }
    }

    if (!found) {
      // Pas de receveur valide trouvé, échec de cette tentative
      return null;
    }
  }

  return assignments;
}

/**
 * Mélange un tableau (Fisher-Yates)
 */
function shuffleArray<T>(array: T[]): void {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

/**
 * Vérifie si un tirage est possible avec les exclusions actuelles
 */
export async function canPerformDraw(eventId: string): Promise<{ possible: boolean; reason?: string }> {
  const participants = await prisma.participant.findMany({
    where: { eventId },
  });

  if (participants.length < 2) {
    return { possible: false, reason: 'Il faut au moins 2 participants' };
  }

  const exclusions = await prisma.exclusion.findMany({
    where: { eventId },
  });

  // Vérification simple : chaque participant doit avoir au moins un receveur possible
  const exclusionMap = new Map<string, Set<string>>();
  
  for (const p of participants) {
    exclusionMap.set(p.id, new Set([p.id]));
  }

  for (const e of exclusions) {
    const set = exclusionMap.get(e.participantId);
    if (set) {
      set.add(e.excludedParticipantId);
    }
  }

  for (const p of participants) {
    const excluded = exclusionMap.get(p.id) || new Set();
    const possibleReceivers = participants.filter(r => !excluded.has(r.id));
    
    if (possibleReceivers.length === 0) {
      return { 
        possible: false, 
        reason: `${p.name} n'a aucun receveur possible avec les exclusions actuelles` 
      };
    }
  }

  return { possible: true };
}
