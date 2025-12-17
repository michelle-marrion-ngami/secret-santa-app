import { getLocale, getTranslations } from 'next-intl/server';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { CreateEventForm } from '@/components/CreateEventForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function CreatePage() {
  const locale = await getLocale();
  const t = await getTranslations();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-santa-cream/70 hover:text-santa-cream transition-colors">
          <ArrowLeft className="w-4 h-4" />
          {t('common.back')}
        </Link>
        <LanguageSwitcher currentLocale={locale} />
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🎄</div>
            <h1 className="title-display text-2xl text-santa-cream mb-2">
              {t('event.createTitle')}
            </h1>
            <p className="text-santa-cream/70">
              {t('event.createSubtitle')}
            </p>
          </div>

          <div className="card">
            <CreateEventForm locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
