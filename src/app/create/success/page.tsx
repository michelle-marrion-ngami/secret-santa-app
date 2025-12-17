import { getLocale, getTranslations } from 'next-intl/server';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { CheckCircle, Mail } from 'lucide-react';

interface SuccessPageProps {
  searchParams: { email?: string };
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const locale = await getLocale();
  const t = await getTranslations();
  const email = searchParams.email || '';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="p-4 flex justify-end">
        <LanguageSwitcher currentLocale={locale} />
      </header>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <div className="card py-12">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            
            <h1 className="title-display text-2xl text-santa-cream mb-4">
              {locale === 'fr' ? 'Événement créé !' : 'Event created!'}
            </h1>
            
            <p className="text-santa-cream/70 mb-6">
              {locale === 'fr' 
                ? 'Votre Secret Santa a été créé avec succès.'
                : 'Your Secret Santa has been created successfully.'
              }
            </p>

            <div className="bg-black/20 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-center gap-2 text-santa-gold mb-2">
                <Mail className="w-5 h-5" />
                <span className="font-medium">
                  {locale === 'fr' ? 'Vérifiez votre email' : 'Check your email'}
                </span>
              </div>
              <p className="text-santa-cream/60 text-sm">
                {locale === 'fr'
                  ? `Un lien d'accès a été envoyé à ${email}`
                  : `An access link has been sent to ${email}`
                }
              </p>
            </div>

            <p className="text-santa-cream/50 text-sm">
              {locale === 'fr'
                ? 'Cliquez sur le lien dans l\'email pour accéder à votre tableau de bord et inviter des participants.'
                : 'Click the link in the email to access your dashboard and invite participants.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
