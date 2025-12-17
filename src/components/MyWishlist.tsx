'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Plus, Trash2, ExternalLink, Sparkles } from 'lucide-react';

interface WishlistItem {
  id: string;
  title: string;
  description: string | null;
  link: string | null;
  priority: number;
}

interface MyWishlistProps {
  participantId: string;
  initialItems: WishlistItem[];
}

export function MyWishlist({ participantId, initialItems }: MyWishlistProps) {
  const t = useTranslations('wishlist');
  const [items, setItems] = useState<WishlistItem[]>(initialItems);
  const [isAdding, setIsAdding] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participantId,
          title: title.trim(),
          description: description.trim() || null,
          link: link.trim() || null,
        }),
      });

      if (response.ok) {
        const newItem = await response.json();
        setItems([...items, newItem]);
        setTitle('');
        setDescription('');
        setLink('');
        setIsAdding(false);
      }
    } catch (error) {
      console.error('Error adding wishlist item:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (itemId: string) => {
    try {
      const response = await fetch(`/api/wishlist/${itemId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setItems(items.filter(item => item.id !== itemId));
      }
    } catch (error) {
      console.error('Error deleting wishlist item:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-santa-gold" />
            <div>
              <h2 className="title-display text-xl text-santa-cream">{t('title')}</h2>
              <p className="text-santa-cream/60 text-sm">{t('subtitle')}</p>
            </div>
          </div>
          {!isAdding && (
            <button
              onClick={() => setIsAdding(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              {t('addItem')}
            </button>
          )}
        </div>

        {/* Add form */}
        {isAdding && (
          <form onSubmit={handleAdd} className="bg-black/20 rounded-lg p-4 space-y-4">
            <div>
              <label className="block text-santa-gold text-sm mb-1">{t('itemTitle')}</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('itemTitlePlaceholder')}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-santa-gold text-sm mb-1">{t('itemDescription')}</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t('itemDescriptionPlaceholder')}
                className="input-field resize-none"
                rows={2}
              />
            </div>
            <div>
              <label className="block text-santa-gold text-sm mb-1">{t('itemLink')}</label>
              <input
                type="url"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder={t('itemLinkPlaceholder')}
                className="input-field"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isLoading || !title.trim()}
                className="btn-primary flex-1"
              >
                {isLoading ? <span className="spinner mx-auto" /> : t('addItem')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setTitle('');
                  setDescription('');
                  setLink('');
                }}
                className="btn-secondary"
              >
                {t('cancel') || 'Annuler'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Items list */}
      {items.length === 0 ? (
        <div className="card text-center py-10">
          <div className="text-5xl mb-4">🎁</div>
          <p className="text-santa-cream/60">{t('empty')}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="card flex items-start justify-between gap-4"
            >
              <div className="flex-1">
                <h3 className="text-santa-cream font-medium">{item.title}</h3>
                {item.description && (
                  <p className="text-santa-cream/60 text-sm mt-1">{item.description}</p>
                )}
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-santa-gold text-sm hover:underline mt-2"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Voir le lien
                  </a>
                )}
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                className="text-santa-cream/40 hover:text-red-400 transition-colors p-2"
                title="Supprimer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
