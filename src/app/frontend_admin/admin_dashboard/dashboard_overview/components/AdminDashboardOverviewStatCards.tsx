'use client';

import type { ReactNode } from 'react';
import en from '@/app/frontend_admin/admin_dashboard/dashboard_overview/locales/admin_dashboard_overview_en.json';
import hi from '@/app/frontend_admin/admin_dashboard/dashboard_overview/locales/admin_dashboard_overview_hi.json';
import type { AdminDashboardOverviewMetrics } from '@/app/frontend_admin/admin_dashboard/dashboard_overview/types/admin_dashboard_overview.types';

export type DashboardLocale = 'en' | 'hi';
export type DashboardLabel = keyof typeof en;
export type DashboardTranslator = (key: DashboardLabel) => string;
// Temporary leaf-local dictionary seam. Canonical host next-intl bridge remains open.
const dictionaries: Record<DashboardLocale, Record<DashboardLabel, string>> = { en, hi };
export function dashboardTranslator(locale: DashboardLocale): DashboardTranslator {
  return key => dictionaries[locale][key];
}
export function dashboardFormatters(locale: DashboardLocale) {
  const tag = locale === 'hi' ? 'hi-IN' : 'en-IN';
  const number = new Intl.NumberFormat(tag);
  const money = new Intl.NumberFormat(tag, { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
  const percent = new Intl.NumberFormat(tag, { style: 'percent', maximumFractionDigits: 1 });
  const date = new Intl.DateTimeFormat(tag, { dateStyle: 'medium', timeZone: 'UTC' });
  const month = new Intl.DateTimeFormat(tag, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const displayDate = (value: string, formatter: Intl.DateTimeFormat) => {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? '—' : formatter.format(parsed);
  };
  return {
    count: (value: number | null) => value === null ? '—' : number.format(value),
    money: (value: number | null) => value === null ? '—' : money.format(value),
    percent: (value: number | null) => value === null ? '—' : percent.format(value / 100),
    date: (value: string) => displayDate(value, date),
    month: (value: string) => displayDate(`${value}-01T00:00:00Z`, month),
  };
}
export function MetricCard({ label, value, detail }: { label: string; value: string; detail?: ReactNode }) {
  return <div className="min-w-0 rounded-lg border border-border bg-card p-4">
    <dt className="break-words text-sm font-medium text-secondary">{label}</dt>
    <dd className="mt-2 break-words text-2xl font-semibold tabular-nums text-primary-text">{value}</dd>
    {detail && <dd className="mt-1 break-words text-xs text-secondary">{detail}</dd>}
  </div>;
}
/** Operational cards from source ID 062; no separate fetch or business state. */
export function AdminDashboardOverviewStatCards({ metrics, locale }: { metrics: AdminDashboardOverviewMetrics; locale: DashboardLocale }) {
  const t = dashboardTranslator(locale), f = dashboardFormatters(locale);
  return <dl className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
    <MetricCard label={t('occupancy')} value={f.percent(metrics.occupancyPercent)} detail={`${f.count(metrics.occupiedBeds)} / ${f.count(metrics.totalBeds)} ${t('totalBeds')}`} />
    <MetricCard label={t('vacantBeds')} value={f.count(metrics.vacantBeds)} />
    <MetricCard label={t('pendingRent')} value={f.money(metrics.pendingRent)} />
    <MetricCard label={t('openComplaints')} value={f.count(metrics.openComplaints)} />
  </dl>;
}
