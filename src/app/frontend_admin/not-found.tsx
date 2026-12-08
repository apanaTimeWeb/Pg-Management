import { adminNavigationTranslator } from '@/app/frontend_admin/admin_navigation/config/admin_navigation.config';

// Neutral error content; no protected navigation or fabricated login success.
export default function AdminNotFound() {
  const t = adminNavigationTranslator('en');
  const hi = adminNavigationTranslator('hi');
  return (
    <section className="flex min-h-64 flex-col items-center justify-center gap-3 bg-page p-6 text-center text-primary-text">
      <h1 className="text-xl font-semibold">{t('lockedTitle')}</h1>
      <p lang="hi">{hi('lockedTitle')}</p>
      <p className="max-w-md text-secondary">{t('lockedDetail')}</p>
      <p lang="hi" className="max-w-md text-secondary">{hi('lockedDetail')}</p>
    </section>
  );
}
