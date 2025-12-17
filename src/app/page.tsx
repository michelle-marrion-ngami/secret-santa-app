import { getLocale, getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { getCurrentParticipant } from '@/lib/auth';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { LoginForm } from '@/components/LoginForm';
import { Gift, Sparkles, Users, Eye } from 'lucide-react';

export default async function HomePage() {
  // Vérifier si l'utilisateur est déjà connecté
  const participant = await getCurrentParticipant();
  
  if (participant) {
    // Rediriger vers le dashboard approprié
    if (participant.role === 'SUPER_ADMIN' || participant.role === 'ADMIN') {
      redirect(`/event/${participant.eventId}/admin`);
    } else {
      redirect(`/event/${participant.eventId}`);
    }
  }

  const locale = await getLocale();
  const t = await getTranslations();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="p-4 flex justify-end">
        <LanguageSwitcher currentLocale={locale} />
      </header>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo / Title */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4 animate-float">🎅</div>
            <h1 className="title-script text-5xl text-santa-cream mb-2">
              Secret Santa
            </h1>
            <p className="title-display text-santa-gold text-sm tracking-[0.3em] uppercase">
              Amis Invisibles
            </p>
          </div>

          {/* Card */}
          <div className="card">
            <h2 className="title-display text-2xl text-santa-cream text-center mb-2">
              {t('auth.loginTitle')}
            </h2>
            <p className="text-santa-cream/70 text-center mb-8">
              {t('auth.loginSubtitle')}
            </p>

            <LoginForm />
          </div>

          {/* Features */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            <FeatureCard
              icon={<Gift className="w-5 h-5" />}
              title={locale === 'fr' ? 'Tirage équitable' : 'Fair draw'}
              description={locale === 'fr' ? 'Algorithme aléatoire' : 'Random algorithm'}
            />
            <FeatureCard
              icon={<Users className="w-5 h-5" />}
              title={locale === 'fr' ? 'Facile à gérer' : 'Easy to manage'}
              description={locale === 'fr' ? 'Invitez par email' : 'Invite by email'}
            />
            <FeatureCard
              icon={<Sparkles className="w-5 h-5" />}
              title={locale === 'fr' ? 'Listes de souhaits' : 'Wishlists'}
              description={locale === 'fr' ? 'Partagez vos envies' : 'Share your wishes'}
            />
            <FeatureCard
              icon={<Eye className="w-5 h-5" />}
              title={locale === 'fr' ? 'Vue admin' : 'Admin view'}
              description={locale === 'fr' ? 'Suivez les tirages' : 'Track all draws'}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="p-4 text-center text-santa-cream/40 text-sm">
        Made with ❤️ for AGL Group
      </footer>
    </div>
  );
}

function FeatureCard({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) {
  return (
    <div className="glass p-4 text-center">
      <div className="text-santa-gold mb-2 flex justify-center">{icon}</div>
      <h3 className="text-santa-cream font-medium text-sm mb-1">{title}</h3>
      <p className="text-santa-cream/50 text-xs">{description}</p>
    </div>
  );
}
