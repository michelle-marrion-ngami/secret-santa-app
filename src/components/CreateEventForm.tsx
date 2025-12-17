'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Calendar, FileText, Tag, Sparkles, AlertCircle } from 'lucide-react';

export function CreateEventForm() {
  const t = useTranslations();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    giftDate: '',
    creatorName: '',
    creatorEmail: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Une erreur est survenue');
        setIsLoading(false);
        return;
      }

      // Rediriger vers une page de confirmation
      router.push(`/create/success?email=${encodeURIComponent(formData.creatorEmail)}`);
    } catch {
      setError('Une erreur est survenue');
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Event name */}
      <div>
        <label htmlFor="name" className="block text-santa-gold text-sm mb-2">
          {t('event.name')} *
        </label>
        <div className="relative">
          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-santa-cream/40" />
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder={t('event.namePlaceholder')}
            required
            className="input-field pl-11"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-santa-gold text-sm mb-2">
          {t('event.description')}
        </label>
        <div className="relative">
          <FileText className="absolute left-3 top-3 w-5 h-5 text-santa-cream/40" />
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder={t('event.descriptionPlaceholder')}
            className="input-field pl-11 min-h-[100px]"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Gift date */}
      <div>
        <label htmlFor="giftDate" className="block text-santa-gold text-sm mb-2">
          {t('event.giftDate')}
        </label>
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-santa-cream/40" />
          <input
            type="date"
            id="giftDate"
            value={formData.giftDate}
            onChange={(e) => setFormData({ ...formData, giftDate: e.target.value })}
            className="input-field pl-11"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Separator */}
      <div className="border-t border-santa-gold/20 pt-6">
        <p className="text-santa-cream/70 text-sm mb-4">
          Vos informations (vous serez le Super Admin)
        </p>
      </div>

      {/* Creator name */}
      <div>
        <label htmlFor="creatorName" className="block text-santa-gold text-sm mb-2">
          {t('participants.name')} *
        </label>
        <input
          type="text"
          id="creatorName"
          value={formData.creatorName}
          onChange={(e) => setFormData({ ...formData, creatorName: e.target.value })}
          placeholder={t('participants.namePlaceholder')}
          required
          className="input-field"
          disabled={isLoading}
        />
      </div>

      {/* Creator email */}
      <div>
        <label htmlFor="creatorEmail" className="block text-santa-gold text-sm mb-2">
          {t('participants.email')} *
        </label>
        <input
          type="email"
          id="creatorEmail"
          value={formData.creatorEmail}
          onChange={(e) => setFormData({ ...formData, creatorEmail: e.target.value })}
          placeholder={t('participants.emailPlaceholder')}
          pattern=".*@aglgroup\.com$"
          required
          className="input-field"
          disabled={isLoading}
        />
        <p className="text-santa-cream/40 text-xs mt-2">
          {t('auth.invalidDomain')}
        </p>
      </div>

      {/* Error message */}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
          <p className="text-red-300 text-sm">{error}</p>
        </div>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={isLoading || !formData.creatorEmail.endsWith('@aglgroup.com')}
        className="btn-primary w-full flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <div className="spinner" />
            <span>Création en cours...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>{t('event.createButton')}</span>
          </>
        )}
      </button>
    </form>
  );
}
