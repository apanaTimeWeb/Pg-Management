'use client';

import { dashboardTranslator, dashboardFormatters, MetricCard } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewStatCards';
import type { DashboardLocale, DashboardLabel } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewStatCards';
import { ADMIN_DASHBOARD_OVERVIEW_ROUTES } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/config/admin_dashboard_overview.url_config';
import type { AdminDashboardOverviewSnapshot } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';

/** Navigation intentions are retained, but no route is ready or authorized in B008. */
export function DashboardUnavailableAction({ action, label, locale }: {
  action: keyof typeof ADMIN_DASHBOARD_OVERVIEW_ROUTES; label: DashboardLabel; locale: DashboardLocale;
}) {
  const t = dashboardTranslator(locale);
  return <button type="button" disabled data-planned-destination={ADMIN_DASHBOARD_OVERVIEW_ROUTES[action]}
    className="min-h-11 min-w-0 cursor-not-allowed break-words rounded-md border border-border bg-input px-3 py-2 text-sm text-secondary">
    {t(label)} <span className="block text-xs">{t('actionUnavailable')}</span>
  </button>;
}
export function maskedName(value: string | null, locale: DashboardLocale): string {
  return value === null ? '—' : dashboardTranslator(locale)('masked');
}
export function dashboardStatus(value: string, locale: DashboardLocale): string {
  const t = dashboardTranslator(locale);
  switch (value.toLowerCase()) {
    case 'interested': return t('interested'); case 'visited': return t('visited'); case 'dropped': return t('dropped');
    case 'pending': return t('pending'); case 'approved': return t('approved'); case 'rejected': return t('rejected');
    case 'verification': return t('verification'); case 'ready': return t('ready'); default: return t('unknownStatus');
  }
}
/** Reconstructed source ID 022. All values come from the selected snapshot. */
export function AdminDashboardOverviewOverviewView({ snapshot, locale }: { snapshot: AdminDashboardOverviewSnapshot; locale: DashboardLocale }) {
  const t = dashboardTranslator(locale), f = dashboardFormatters(locale);
  const { metrics: m, admission: a } = snapshot;
  const alerts = [
    { label: 'openComplaints', value: m.openComplaints, detail: a.unresolvedComplaintsDetail, action: 'complaints' },
    { label: 'overduePayments', value: a.overduePayments, detail: a.overduePaymentsDetail, action: 'dues' },
    { label: 'upcomingCheckouts', value: a.upcomingCheckouts, detail: a.upcomingCheckoutsDetail, action: 'noticePeriod' },
  ] as const;
  return <div className="min-w-0 space-y-4">
    <div className="flex flex-wrap gap-2">
      <DashboardUnavailableAction action="newAdmission" label="newAdmission" locale={locale}/>
      <DashboardUnavailableAction action="collectRent" label="collectRent" locale={locale}/>
    </div>
    <dl className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard label={t('activeStudents')} value={f.count(a.activeStudents)} detail={`${t('newStudentsThisMonth')}: ${f.count(a.newStudentsThisMonth)}`}/>
      <MetricCard label={t('availableBeds')} value={`${f.count(m.vacantBeds)} / ${f.count(m.totalBeds)}`} detail={`${t('occupancy')}: ${f.percent(m.occupancyPercent)}`}/>
      <MetricCard label={t('thisMonthCollection')} value={f.money(m.thisMonthCollection)} detail={`${t('expectedRevenue')}: ${f.money(a.expectedRevenue)}`}/>
      <MetricCard label={t('totalExpenses')} value={f.money(m.totalExpenses)} detail={`${t('pendingDues')}: ${f.money(a.pendingDues)}`}/>
    </dl>
    <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-3">
      <section className="min-w-0 space-y-4 rounded-lg border border-border bg-card p-4 xl:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-semibold">{t('admissionPipeline')}</h2><DashboardUnavailableAction action="newAdmission" label="viewAll" locale={locale}/></div>
        <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <MetricCard label={t('newEnquiries')} value={f.count(a.newEnquiries)}/><MetricCard label={t('pendingVerification')} value={f.count(a.pendingVerification)}/><MetricCard label={t('readyToCheckIn')} value={f.count(a.readyToCheckIn)}/>
        </dl>
        <h3 className="font-semibold">{t('recentAdmissionActivity')}</h3>
        {a.recentAdmissionActivity === null ? <p className="text-sm text-secondary">{t('unavailable')}</p> : a.recentAdmissionActivity.length === 0 ? <p className="text-sm text-secondary">{t('noRecords')}</p> : <>
          <ul className="divide-y divide-border">{a.recentAdmissionActivity.slice(0, 5).map((activity, index) => <li key={index} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><div className="min-w-0 break-words"><p className="font-medium">{maskedName(activity.name, locale)}</p><p className="text-secondary">{activity.detail}</p></div><span className="text-secondary">{dashboardStatus(activity.status, locale)}</span></li>)}</ul>
          {a.recentAdmissionActivity.length > 5 && <p className="text-xs text-secondary">{t('summaryLimit')}</p>}
        </>}
      </section>
      <section className="min-w-0 space-y-3 rounded-lg border border-border bg-card p-4"><h2 className="text-lg font-semibold">{t('actionRequired')}</h2>
        <ul className="divide-y divide-border">{alerts.map(alert => <li key={alert.label} className="space-y-2 py-3"><p className="break-words font-medium">{t(alert.label)}: {f.count(alert.value)}</p><p className="break-words text-sm text-secondary">{alert.detail ?? t('unavailable')}</p><DashboardUnavailableAction action={alert.action} label={alert.label} locale={locale}/></li>)}</ul>
        <DashboardUnavailableAction action="auditLogs" label="auditLogs" locale={locale}/>
      </section>
    </div>
  </div>;
}
