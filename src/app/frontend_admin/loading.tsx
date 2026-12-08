import { adminNavigationTranslator } from '@/app/frontend_admin/admin_navigation/config/admin_navigation.config';

export default function AdminLoading() {
  const t = adminNavigationTranslator('en');
  const hi = adminNavigationTranslator('hi');
  return (
    <section role="status" aria-busy="true" className="min-h-64 space-y-4 bg-page p-4 text-primary-text md:p-6">
      <p>{t('loading')} / <span lang="hi">{hi('loading')}</span></p>
      <div aria-hidden="true" className="space-y-4 motion-safe:animate-pulse">
        <div className="h-12 rounded-lg bg-skeleton-base"/>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="h-24 rounded-lg bg-skeleton-base"/><div className="h-24 rounded-lg bg-skeleton-base"/><div className="h-24 rounded-lg bg-skeleton-base"/>
        </div>
        <div className="h-40 rounded-lg bg-skeleton-base"/>
      </div>
    </section>
  );
}
