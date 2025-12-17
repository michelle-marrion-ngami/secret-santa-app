'use client';

import { useTranslations } from 'next-intl';
import { ExternalLink, User } from 'lucide-react';

interface WishlistItem {
  id: string;
  title: string;
  description: string | null;
  link: string | null;
}

interface Participant {
  id: string;
  name: string;
  wishlistItems: WishlistItem[];
}

interface AllWishlistsProps {
  participants: Participant[];
  currentParticipantId: string;
}

export function AllWishlists({ participants, currentParticipantId }: AllWishlistsProps) {
  const t = useTranslations('wishlist');

  // Trier les participants par nom, mais mettre l'utilisateur courant en premier
  const sortedParticipants = [...participants].sort((a, b) => {
    if (a.id === currentParticipantId) return -1;
    if (b.id === currentParticipantId) return 1;
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="title-display text-2xl text-santa-cream mb-2">{t('allWishlists')}</h2>
        <p className="text-santa-cream/60">{t('allWishlistsSubtitle')}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {sortedParticipants.map((participant) => (
          <div
            key={participant.id}
            className={`card ${participant.id === currentParticipantId ? 'ring-2 ring-santa-gold' : ''}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-santa-gold/20 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-santa-gold" />
              </div>
              <div>
                <h3 className="text-santa-cream font-medium">
                  {participant.name}
                  {participant.id === currentParticipantId && (
                    <span className="text-santa-gold text-sm ml-2">(vous)</span>
                  )}
                </h3>
                <p className="text-santa-cream/50 text-xs">
                  {participant.wishlistItems.length} souhait{participant.wishlistItems.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>

            {participant.wishlistItems.length === 0 ? (
              <p className="text-santa-cream/40 text-sm italic">{t('noItems')}</p>
            ) : (
              <ul className="space-y-2">
                {participant.wishlistItems.map((item) => (
                  <li
                    key={item.id}
                    className="bg-black/20 rounded-lg p-3"
                  >
                    <p className="text-santa-cream text-sm font-medium">{item.title}</p>
                    {item.description && (
                      <p className="text-santa-cream/50 text-xs mt-1">{item.description}</p>
                    )}
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-santa-gold text-xs hover:underline mt-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Lien
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
