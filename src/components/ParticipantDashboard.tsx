'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Gift, Sparkles, Users, Heart, ExternalLink, Plus, Trash2, Clock } from 'lucide-react';
import type { Event, Participant, WishlistItem } from '@prisma/client';

type ParticipantWithWishlist = Participant & {
  wishlistItems: WishlistItem[];
};

type ParticipantWithAssignment = Participant & {
  assignedTo: ParticipantWithWishlist | null;
  wishlistItems: WishlistItem[];
};

interface ParticipantDashboardProps {
  participant: ParticipantWithAssignment;
  event: Event;
  allParticipants: ParticipantWithWishlist[];
}

export function ParticipantDashboard({ 
  participant, 
  event, 
  allParticipants 
}: ParticipantDashboardProps) {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<'draw' | 'wishlist' | 'all'>('draw');

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <TabButton
          active={activeTab === 'draw'}
          onClick={() => setActiveTab('draw')}
          icon={<Gift className="w-4 h-4" />}
          label={t('myDraw.title')}
        />
        <TabButton
          active={activeTab === 'wishlist'}
          onClick={() => setActiveTab('wishlist')}
          icon={<Sparkles className="w-4 h-4" />}
          label={t('wishlist.title')}
        />
        <TabButton
          active={activeTab === 'all'}
          onClick={() => setActiveTab('all')}
          icon={<Users className="w-4 h-4" />}
          label={t('wishlist.allWishlists')}
        />
      </div>

      {/* Content */}
      {activeTab === 'draw' && (
        <MyDrawSection participant={participant} event={event} />
      )}
      {activeTab === 'wishlist' && (
        <MyWishlistSection participant={participant} />
      )}
      {activeTab === 'all' && (
        <AllWishlistsSection participants={allParticipants} currentParticipantId={participant.id} />
      )}
    </div>
  );
}

function TabButton({ 
  active, 
  onClick, 
  icon, 
  label 
}: { 
  active: boolean; 
  onClick: () => void; 
  icon: React.ReactNode; 
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap
        ${active 
          ? 'bg-santa-gold text-santa-red-deep' 
          : 'bg-white/10 text-santa-cream hover:bg-white/20'
        }
      `}
    >
      {icon}
      {label}
    </button>
  );
}

function MyDrawSection({ 
  participant, 
  event 
}: { 
  participant: ParticipantWithAssignment; 
  event: Event;
}) {
  const t = useTranslations();

  if (!event.drawCompleted || !participant.assignedTo) {
    return (
      <div className="card text-center py-12">
        <div className="text-6xl mb-4">🎁</div>
        <h2 className="title-display text-2xl text-santa-cream mb-2">
          {t('myDraw.notDrawnYet')}
        </h2>
        <p className="text-santa-cream/70">
          {t('myDraw.waitForDraw')}
        </p>
        <div className="flex items-center justify-center gap-2 mt-4 text-santa-gold">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{t('myDraw.waitForDraw')}</span>
        </div>
      </div>
    );
  }

  const assignedTo = participant.assignedTo;

  return (
    <div className="space-y-6">
      {/* Reveal card */}
      <div className="card text-center py-8">
        <p className="text-santa-gold text-sm uppercase tracking-wider mb-4">
          {t('myDraw.youGiftTo')}
        </p>
        <div className="text-5xl mb-4">🎁</div>
        <h2 className="title-script text-4xl text-santa-cream">
          ✨ {assignedTo.name} ✨
        </h2>
      </div>

      {/* Their wishlist */}
      <div className="card-dark">
        <h3 className="title-display text-xl text-santa-gold mb-4 flex items-center gap-2">
          <Heart className="w-5 h-5" />
          {t('myDraw.theirWishlist')}
        </h3>

        {assignedTo.wishlistItems.length === 0 ? (
          <p className="text-santa-cream/50 italic">
            {t('myDraw.noWishlist')}
          </p>
        ) : (
          <ul className="space-y-3">
            {assignedTo.wishlistItems.map((item) => (
              <li key={item.id} className="bg-black/20 rounded-lg p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-santa-cream font-medium">{item.title}</h4>
                    {item.description && (
                      <p className="text-santa-cream/60 text-sm mt-1">{item.description}</p>
                    )}
                  </div>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-santa-gold hover:text-santa-gold-light"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function MyWishlistSection({ participant }: { participant: ParticipantWithAssignment }) {
  const t = useTranslations();
  const [items, setItems] = useState(participant.wishlistItems);
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', description: '', link: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      });

      if (res.ok) {
        const item = await res.json();
        setItems([...items, item]);
        setNewItem({ title: '', description: '', link: '' });
        setIsAdding(false);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (itemId: string) => {
    try {
      const res = await fetch(`/api/wishlist/${itemId}`, { method: 'DELETE' });
      if (res.ok) {
        setItems(items.filter(i => i.id !== itemId));
      }
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="title-display text-xl text-santa-cream flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-santa-gold" />
              {t('wishlist.title')}
            </h2>
            <p className="text-santa-cream/60 text-sm mt-1">
              {t('wishlist.subtitle')}
            </p>
          </div>
          {!isAdding && (
            <button
              onClick={() => setIsAdding(true)}
              className="btn-secondary flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              {t('wishlist.addItem')}
            </button>
          )}
        </div>

        {/* Add form */}
        {isAdding && (
          <form onSubmit={handleAdd} className="bg-black/20 rounded-lg p-4 mb-6 space-y-4">
            <div>
              <label className="block text-santa-gold text-sm mb-1">
                {t('wishlist.itemTitle')} *
              </label>
              <input
                type="text"
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                placeholder={t('wishlist.itemTitlePlaceholder')}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-santa-gold text-sm mb-1">
                {t('wishlist.itemDescription')}
              </label>
              <textarea
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                placeholder={t('wishlist.itemDescriptionPlaceholder')}
                className="input-field min-h-[80px]"
              />
            </div>
            <div>
              <label className="block text-santa-gold text-sm mb-1">
                {t('wishlist.itemLink')}
              </label>
              <input
                type="url"
                value={newItem.link}
                onChange={(e) => setNewItem({ ...newItem, link: e.target.value })}
                placeholder={t('wishlist.itemLinkPlaceholder')}
                className="input-field"
              />
            </div>
            <div className="flex gap-3">
              <button type="submit" className="btn-primary" disabled={isLoading}>
                {isLoading ? <span className="spinner" /> : t('common.save')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setNewItem({ title: '', description: '', link: '' });
                }}
                className="btn-secondary"
              >
                {t('common.cancel')}
              </button>
            </div>
          </form>
        )}

        {/* Items list */}
        {items.length === 0 ? (
          <p className="text-santa-cream/50 italic text-center py-8">
            {t('wishlist.empty')}
          </p>
        ) : (
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.id} className="bg-black/20 rounded-lg p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <h4 className="text-santa-cream font-medium">{item.title}</h4>
                    {item.description && (
                      <p className="text-santa-cream/60 text-sm mt-1">{item.description}</p>
                    )}
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-santa-gold hover:underline text-sm mt-2 inline-flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Voir le lien
                      </a>
                    )}
                  </div>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-400 hover:text-red-300 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function AllWishlistsSection({ 
  participants, 
  currentParticipantId 
}: { 
  participants: ParticipantWithWishlist[];
  currentParticipantId: string;
}) {
  const t = useTranslations();

  // Exclure le participant courant
  const others = participants.filter(p => p.id !== currentParticipantId);

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="title-display text-xl text-santa-cream flex items-center justify-center gap-2">
          <Users className="w-5 h-5 text-santa-gold" />
          {t('wishlist.allWishlists')}
        </h2>
        <p className="text-santa-cream/60 text-sm mt-1">
          {t('wishlist.allWishlistsSubtitle')}
        </p>
      </div>

      {others.map((p) => (
        <div key={p.id} className="card">
          <h3 className="title-display text-lg text-santa-gold mb-3">
            {p.name}
          </h3>
          {p.wishlistItems.length === 0 ? (
            <p className="text-santa-cream/50 italic text-sm">
              {t('wishlist.noItems')}
            </p>
          ) : (
            <ul className="space-y-2">
              {p.wishlistItems.map((item) => (
                <li key={item.id} className="bg-black/20 rounded-lg p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-santa-cream text-sm font-medium">{item.title}</h4>
                      {item.description && (
                        <p className="text-santa-cream/60 text-xs mt-1">{item.description}</p>
                      )}
                    </div>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-santa-gold hover:text-santa-gold-light"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
