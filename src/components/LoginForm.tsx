'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';

type FormState = 'idle' | 'loading' | 'success' | 'error';

export function LoginForm() {
  const t = useTranslations('auth');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<FormState>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setState('loading');

    try {
      const response = await fetch('/api/auth/request-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || t('error'));
        setState('error');
        return;
      }

      setState('success');
    } catch {
      setError(t('error'));
      setState('error');
    }
  };

  if (state === 'success') {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-400" />
        </div>
        <h3 className="title-display text-xl text-santa-cream mb-2">
          {t('magicLinkSent')}
        </h3>
        <p className="text-santa-cream/70 mb-4">
          {t('magicLinkSentDesc')}
        </p>
        <p className="text-santa-cream/50 text-sm">
          {t('checkSpam')}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="email" className="block text-santa-gold text-sm mb-2">
          {t('email')}
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-santa-cream/40" />
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('emailPlaceholder')}
            required
            pattern=".*@(aglgroup\.com|gmail\.com)$"
            className="input-field pl-11"
            disabled={state === 'loading'}
          />
        </div>
        <p className="text-santa-cream/40 text-xs mt-2">
          {t('invalidDomain')}
        </p>
      </div>

      {state === 'error' && error && (
        <div className="flex items-center gap-2 p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
          <p className="text-red-300 text-sm">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={state === 'loading' || (!email.endsWith('@aglgroup.com') && !email.endsWith('@gmail.com'))}
        className="btn-primary w-full flex items-center justify-center gap-2"
      >
        {state === 'loading' ? (
          <>
            <div className="spinner" />
            <span>...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>{t('sendMagicLink')}</span>
          </>
        )}
      </button>
    </form>
  );
}
