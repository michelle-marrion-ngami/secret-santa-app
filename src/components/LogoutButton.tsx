'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { LogOut } from 'lucide-react';

export function LogoutButton() {
  const router = useRouter();
  const t = useTranslations('auth');

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 px-3 py-2 text-santa-cream/70 hover:text-santa-cream hover:bg-white/10 rounded-lg transition-colors text-sm"
      title={t('logout')}
    >
      <LogOut className="w-4 h-4" />
      <span className="hidden sm:inline">{t('logout')}</span>
    </button>
  );
}
