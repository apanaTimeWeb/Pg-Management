'use client';

import { useId, useState } from 'react';
import type { ChangeEvent, ReactNode } from 'react';
import { useAdminDashboardOverviewData } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/hooks/useAdminDashboardOverviewData';
import { deriveAdminDashboardOverviewHealth, deriveAdminDashboardOverviewProfitMargin } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/api/admin_dashboard_overview.api';
import type { AdminDashboardOverviewRequest, AdminDashboardOverviewSnapshot, AdminDashboardOverviewPropertySelection } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';
import { AdminDashboardOverviewEmptyState } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewEmptyState';
import type { DashboardUnavailableState } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewEmptyState';
import { AdminDashboardOverviewOverviewView, DashboardUnavailableAction, maskedName, dashboardStatus } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewOverviewView';
import { AdminDashboardOverviewStatCards, MetricCard, dashboardTranslator, dashboardFormatters } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewStatCards';
import type { DashboardLocale, DashboardLabel } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/components/AdminDashboardOverviewStatCards';

export type DashboardViewState =
  | { status: 'loading' }
  | { status: DashboardUnavailableState; request?: AdminDashboardOverviewRequest }
  | { status: 'ready'; request: AdminDashboardOverviewRequest; selected: AdminDashboardOverviewSnapshot; consolidated: AdminDashboardOverviewSnapshot };

function sameTenantPeriod(a: AdminDashboardOverviewRequest, b: AdminDashboardOverviewRequest): boolean {
  return a.tenant.tenantId === b.tenant.tenantId && a.tenant.branchId === b.tenant.branchId && a.tenant.userId === b.tenant.userId && a.month === b.month;
}
export function dashboardScopeMatches(request: AdminDashboardOverviewRequest, selected: AdminDashboardOverviewSnapshot, consolidated: AdminDashboardOverviewSnapshot): boolean {
  if (!sameTenantPeriod(request, selected.request) || !sameTenantPeriod(request, consolidated.request) || consolidated.request.selection.kind !== 'all' || request.selection.kind !== selected.request.selection.kind) return false;
  const selection = request.selection;
  const allIds = new Set(consolidated.properties.map(p => p.id));
  if (allIds.size !== consolidated.properties.length) return false;
  if (selection.kind === 'all') return selected.properties.length === allIds.size && new Set(selected.properties.map(p => p.id)).size === allIds.size && selected.properties.every(p => allIds.has(p.id));
  return selected.request.selection.kind === 'property' && selected.request.selection.propertyId === selection.propertyId && allIds.has(selection.propertyId) && selected.properties.length === 1 && selected.properties[0]?.id === selection.propertyId;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="min-w-0 space-y-3 rounded-lg border border-border bg-card p-4"><h2 className="break-words text-lg font-semibold">{title}</h2>{children}</section>;
}
function Bar({ value, max, variant }: { value: number; max: number; variant: 'primary' | 'warning' }) {
  const width = max > 0 ? Math.min(100, Math.max(0, value / max * 100)) : 0;
  return <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-input"><div className={variant === 'primary' ? 'h-full rounded-full bg-primary' : 'h-full rounded-full bg-warning'} style={{ width: `${width}%` }}/></div>;
}
function SummaryTable({ headers, rows, locale }: { headers: string[]; rows: string[][]; locale: DashboardLocale }) {
  const t = dashboardTranslator(locale);
  if (!rows.length) return <p className="text-sm text-secondary">{t('noRecords')}</p>;
  return <><div className="overflow-x-auto" tabIndex={0} role="region" aria-label={headers.join(', ')}><table className="w-full text-left text-sm"><thead><tr>{headers.map(h => <th key={h} scope="col" className="border-b border-border p-2 font-medium text-secondary">{h}</th>)}</tr></thead><tbody>{rows.slice(0, 5).map((row, index) => <tr key={index}>{row.map((cell, i) => <td key={i} className="break-words border-b border-border p-2">{cell}</td>)}</tr>)}</tbody></table></div>{rows.length > 5 && <p className="text-xs text-secondary">{t('summaryLimit')}</p>}</>;
}
function categoryLabel(category: string, locale: DashboardLocale): string {
  const t = dashboardTranslator(locale);
  switch (category) { case 'staff_salary': case 'maintenance': case 'groceries': case 'electricity': case 'water': case 'other': return t(category); default: return category; }
}
function ExecutiveView({ selected, consolidated, locale }: { selected: AdminDashboardOverviewSnapshot; consolidated: AdminDashboardOverviewSnapshot; locale: DashboardLocale }) {
  const t = dashboardTranslator(locale), f = dashboardFormatters(locale), m = selected.metrics, g = consolidated.metrics;
  const health = deriveAdminDashboardOverviewHealth(selected, consolidated);
  const margin = deriveAdminDashboardOverviewProfitMargin(consolidated);
  const trend = m.collectionVsPending === null ? null : [...m.collectionVsPending].sort((a, b) => a.month.localeCompare(b.month)).slice(-12);
  const trendMax = Math.max(0, ...(trend ?? []).flatMap(p => [p.collected, p.pending]));
  const quickActions = [ ['addStudent','addStudent'], ['collectRent','viewFinance'], ['complaints','complaints'], ['notices','notices'], ['reports','reports'], ['legacyTaxAction','legacyTaxAction'] ] as const;
  return <div className="min-w-0 space-y-4">
    <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-3">
      <Section title={t('businessHealth')}><p className="text-3xl font-semibold tabular-nums">{health ? `${f.count(health.score)} / 100` : '—'}</p><p>{health ? t(health.grade) : t('unavailable')}</p>{health && <Bar value={health.score} max={100} variant="primary"/>}<p className="text-sm text-secondary">{t('healthNote')}</p></Section>
      <Section title={t('importantAlerts')}>
        {m.openComplaints === 0 && m.pendingRent === 0 && m.vacantBeds === 0 ? <p className="text-sm text-secondary">{t('noAlerts')}</p> : <ul className="space-y-2 text-sm">
          {m.openComplaints > 0 && <li><p>{t('openComplaints')}: {f.count(m.openComplaints)}</p><DashboardUnavailableAction action="complaints" label="complaints" locale={locale}/></li>}
          {m.pendingRent > 0 && <li><p>{t('pendingRent')}: {f.money(m.pendingRent)}</p><DashboardUnavailableAction action="dues" label="pendingDues" locale={locale}/></li>}
          {m.vacantBeds > 0 && <li><p>{t('vacantBeds')}: {f.count(m.vacantBeds)}</p><DashboardUnavailableAction action="availableBeds" label="availableBeds" locale={locale}/></li>}
        </ul>}
      </Section>
      <Section title={t('quickActions')}><div className="grid grid-cols-1 gap-2 sm:grid-cols-2">{quickActions.map(([action,label]) => <DashboardUnavailableAction key={action} action={action} label={label} locale={locale}/>)}</div></Section>
    </div>
    <Section title={t('consolidated')}>
      <p className="text-sm text-secondary">{f.month(consolidated.request.month)}</p>
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"><MetricCard label={t('netProfit')} value={f.money(g.netProfit)} detail={`${t('profitMargin')}: ${f.percent(margin)}`}/><MetricCard label={t('thisMonthCollection')} value={f.money(g.thisMonthCollection)}/><MetricCard label={t('totalExpenses')} value={f.money(g.totalExpenses)}/><MetricCard label={t('yearlyRevenue')} value={f.money(g.yearlyRevenue)}/></dl>
      <h3 className="font-semibold">{t('profitCalculation')}</h3><dl className="space-y-2 text-sm"><div className="flex flex-wrap justify-between gap-2"><dt>{t('thisMonthCollection')}</dt><dd>{f.money(g.thisMonthCollection)}</dd></div>{g.expenseBreakdown.slice(0, 50).map((item,index) => <div key={index} className="flex flex-wrap justify-between gap-2"><dt>{categoryLabel(item.category,locale)}</dt><dd>{f.money(-item.amount)}</dd></div>)}<div className="flex flex-wrap justify-between gap-2 border-t border-border pt-2 font-semibold"><dt>{t('netProfit')}</dt><dd>{f.money(g.netProfit)}</dd></div></dl>{g.expenseBreakdown.length > 50 && <p className="text-xs text-secondary">{t('summaryLimit')}</p>}<p className="text-sm text-secondary">{t('financialCaveat')}</p>
    </Section>
    <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
      <Section title={t('expenseBreakdown')}>{g.expenseBreakdown.length === 0 ? <p className="text-sm text-secondary">{t('noExpenses')}</p> : <ul className="space-y-3">{g.expenseBreakdown.slice(0,50).map((item,index) => <li key={index}><div className="flex flex-wrap justify-between gap-2 text-sm"><span>{categoryLabel(item.category, locale)}</span><span>{f.money(item.amount)}</span></div><Bar value={item.amount} max={g.totalExpenses} variant="primary"/></li>)}</ul>}{g.expenseBreakdown.length > 50 && <p className="text-xs text-secondary">{t('summaryLimit')}</p>}</Section>
      <Section title={t('revenueHealth')}>{trend === null ? <p className="text-sm text-secondary">{t('unavailable')}</p> : trend.length === 0 ? <p className="text-sm text-secondary">{t('noRecords')}</p> : <><ul className="space-y-4">{trend.map((item,index) => <li key={index} className="space-y-1"><p className="font-medium">{f.month(item.month)}</p><p className="text-sm">{t('collected')}: {f.money(item.collected)}</p><Bar value={item.collected} max={trendMax} variant="primary"/><p className="text-sm">{t('pending')}: {f.money(item.pending)}</p><Bar value={item.pending} max={trendMax} variant="warning"/></li>)}</ul>{(m.collectionVsPending?.length ?? 0) > 12 && <p className="text-xs text-secondary">{t('recentMonths')}</p>}</>}</Section>
    </div>
    <Section title={t('operationalView')}><p className="text-sm text-secondary">{t('operationalNote')}</p><AdminDashboardOverviewStatCards metrics={m} locale={locale}/><dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"><MetricCard label={t('totalPGs')} value={f.count(m.totalPGs)}/><MetricCard label={t('totalRooms')} value={f.count(m.totalRooms)}/><MetricCard label={t('staffPresent')} value={f.count(m.staffPresent)}/><MetricCard label={t('messRevenue')} value={f.money(m.messRevenue)}/></dl></Section>
    <Section title={t('occupancyByProperty')}>{m.occupancyByProperty.length === 0 ? <p>{t('noRecords')}</p> : <ul className="space-y-3">{m.occupancyByProperty.slice(0,50).map((p,index) => <li key={index}><p className="break-words text-sm">{p.name}: {f.count(p.occupied)} / {f.count(p.total)}</p><Bar value={p.occupied} max={p.total} variant="primary"/></li>)}</ul>}{m.occupancyByProperty.length > 50 && <p className="text-xs text-secondary">{t('summaryLimit')}</p>}</Section>
    <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
      <Section title={t('defaulters')}><SummaryTable locale={locale} headers={[t('name'),t('room'),t('amount'),t('property')]} rows={m.defaulters.map(p => [maskedName(p.name,locale),p.room ?? '—',f.money(p.amount),p.property])}/></Section>
      <Section title={t('vacantBedsList')}><SummaryTable locale={locale} headers={[t('property'),t('room'),t('bed')]} rows={m.vacantBedsList.map(p => [p.property,p.room,p.bed])}/></Section>
      <Section title={t('latestEnquiries')}><SummaryTable locale={locale} headers={[t('name'),t('date'),t('status'),t('property')]} rows={m.latestEnquiries.map(p => [maskedName(p.name,locale),f.date(p.date),dashboardStatus(p.status,locale),p.property])}/></Section>
    </div>
  </div>;
}

/** UI-only composition seam for the future isolated harness and verified host.
 * It is not authorization. Route entry below never injects a snapshot or test data.
 */
export function AdminDashboardOverviewContent({ state, locale = 'en', onSelectionChange, onRetry }: {
  state: DashboardViewState; locale?: DashboardLocale; onSelectionChange?: (selection: AdminDashboardOverviewPropertySelection) => void; onRetry?: () => void;
}) {
  const t = dashboardTranslator(locale), f = dashboardFormatters(locale);
  const [view, setView] = useState<'overview' | 'executive'>('overview');
  const selectId = useId();
  if (state.status === 'loading') return <DashboardSkeleton locale={locale}/>;
  if (state.status !== 'ready') return <div lang={locale} className="space-y-4 text-primary-text"><h1 className="text-2xl font-semibold">{t('dashboard')}</h1><AdminDashboardOverviewEmptyState state={state.status} locale={locale} onRetry={onRetry} onSelectAll={state.status === 'empty' && state.request?.selection.kind === 'property' && onSelectionChange ? () => onSelectionChange({ kind: 'all' }) : undefined}/></div>;
  const { request, selected, consolidated } = state;
  if (!dashboardScopeMatches(request, selected, consolidated)) return <AdminDashboardOverviewEmptyState state="forbidden" locale={locale}/>;
  if (!consolidated.properties.length) return <AdminDashboardOverviewEmptyState state="empty" locale={locale}/>;
  const selection = request.selection;
  const selectedValue = selection.kind === 'all' ? 'all' : `property:${selection.propertyId}`;
  const currentProperty = selection.kind === 'property' ? consolidated.properties.find(p => p.id === selection.propertyId) : undefined;
  function changeProperty(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.currentTarget.value;
    if (value === 'all') { onSelectionChange?.({ kind: 'all' }); return; }
    const property = consolidated.properties.find(p => `property:${p.id}` === value);
    if (property) onSelectionChange?.({ kind: 'property', propertyId: property.id });
  }
  const views: { id: 'overview' | 'executive'; label: DashboardLabel }[] = [{ id: 'overview', label: 'overview' }, { id: 'executive', label: 'executive' }];
  return <div lang={locale} className="min-w-0 space-y-4 bg-page text-primary-text">
    <header className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between"><div className="min-w-0"><h1 className="break-words text-2xl font-semibold">{t('dashboard')}</h1><p className="break-words text-sm text-secondary">{currentProperty?.name ?? t('allProperties')} · {t('reportingMonth')}: {f.month(request.month)}</p>{currentProperty?.location && <p className="break-words text-sm text-secondary">{currentProperty.location}</p>}</div>
      <div className="min-w-0 space-y-1"><label htmlFor={selectId} className="block text-sm font-medium">{t('propertyScope')}</label><select id={selectId} value={selectedValue} disabled={!onSelectionChange} onChange={changeProperty} className="min-h-11 w-full max-w-full rounded-md border border-border bg-input p-2 text-primary-text focus-visible:outline-2 focus-visible:outline-border-focus"><option value="all">{t('allProperties')}</option>{consolidated.properties.map(p => <option key={p.id} value={`property:${p.id}`}>{p.name}</option>)}</select></div>
    </header>
    <div role="group" aria-label={t('viewLabel')} className="flex flex-wrap gap-2">{views.map(item => <button key={item.id} type="button" aria-pressed={view === item.id} onClick={() => setView(item.id)} className={`min-h-11 rounded-md border border-border px-3 font-medium focus-visible:outline-2 focus-visible:outline-border-focus ${view === item.id ? 'bg-primary-subtle text-primary-text' : 'bg-card text-secondary'}`}>{t(item.label)}</button>)}</div>
    <p className="text-xs text-secondary">{t('unavailableNote')}</p>
    {view === 'overview' ? <AdminDashboardOverviewOverviewView snapshot={selected} locale={locale}/> : <ExecutiveView selected={selected} consolidated={consolidated} locale={locale}/>}
  </div>;
}
export function DashboardSkeleton({ locale = 'en' }: { locale?: DashboardLocale }) {
  const t = dashboardTranslator(locale);
  return <div lang={locale} role="status" aria-busy="true" className="min-w-0 space-y-4 text-primary-text"><span className="sr-only">{t('loading')}</span><div aria-hidden="true" className="space-y-4 motion-safe:animate-pulse"><div className="h-12 w-2/3 rounded-md bg-skeleton-base"/><div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">{[0,1,2,3].map(i => <div key={i} className="h-28 rounded-lg border border-border bg-skeleton-base"/>)}</div><div className="grid grid-cols-1 gap-4 xl:grid-cols-3"><div className="min-h-64 rounded-lg border border-border bg-skeleton-base xl:col-span-2"/><div className="min-h-64 rounded-lg border border-border bg-skeleton-base"/></div></div></div>;
}
/** Production route composition. B006 server layout denies before mounting. B007 hook
 * also denies unconditionally; no prop, URL parameter, or browser session can unlock it.
 */
export function AdminDashboardOverviewMain() {
  const result = useAdminDashboardOverviewData(null);
  return <AdminDashboardOverviewContent state={{ status: result.status }} />;
}
