'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { setCookie } from 'cookies-next';

const locales = [
  { code: 'fr', label: 'FR', flag: '🇫🇷' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
];

interface LanguageSwitcherProps {
  currentLocale: string;
}

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleChange = (locale: string) => {
    setCookie('locale', locale, { maxAge: 60 * 60 * 24 * 365 }); // 1 year
    startTransition(() => {
      router.refresh();
    });
  };

  return (
    <div className="flex items-center gap-1 bg-black/20 rounded-full p-1">
      {locales.map((locale) => (
        <button
          key={locale.code}
          onClick={() => handleChange(locale.code)}
          disabled={isPending}
          className={`
            flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all
            ${currentLocale === locale.code 
              ? 'bg-santa-gold text-santa-red-deep' 
              : 'text-santa-cream/70 hover:text-santa-cream hover:bg-white/10'
            }
            ${isPending ? 'opacity-50 cursor-wait' : ''}
          `}
        >
          <span>{locale.flag}</span>
          <span>{locale.label}</span>
        </button>
      ))}
    </div>
  );
}
