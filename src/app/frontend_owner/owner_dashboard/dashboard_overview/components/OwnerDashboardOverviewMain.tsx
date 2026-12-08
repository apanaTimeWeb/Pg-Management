'use client';

// Existing operational dashboard presentation, extracted from OwnerDashboardMain.

import { 
  Building2, BarChart, TrendingUp, TrendingDown,
  PieChart, Filter, Activity, AlertTriangle, Zap,
  MessageSquare, Bell, Users, ArrowRight, Shield, Megaphone
} from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

import { useOwnerDashboardOverviewData } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/hooks/useOwnerDashboardOverviewData';
import { OWNER_DASHBOARD_OVERVIEW_ROUTES as routes } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/config/owner_dashboard_overview.url_config';
import { OwnerDashboardOverviewStatCards } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/components/OwnerDashboardOverviewStatCards';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export function OwnerDashboardOverviewMain() {
  const data = useOwnerDashboardOverviewData();
  if (data.status === 'loading') {
    return (
      <div role="status" className="flex flex-col gap-3 items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full motion-safe:animate-spin" aria-hidden="true"></div>
        <span className="text-secondary">Loading dashboard…</span>
      </div>
    );
  }

  if (data.status === 'empty') {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <div className="w-20 h-20 bg-primary-subtle rounded-full flex items-center justify-center mb-6">
          <Building2 className="w-10 h-10 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-primary mb-2">Welcome to SmartPG!</h2>
        <p className="text-secondary mb-8 max-w-md">
          You haven&apos;t added any properties yet. Create your first PG to start managing students, rent, and staff.
        </p>
        <Link 
          href={routes.createProperty}
          className="focus-visible:outline-2 focus-visible:outline-border-focus bg-primary-subtle text-primary-text px-6 py-3 rounded-md font-medium hover:bg-page motion-safe:transition-colors"
        >
          ➕ Create your first PG
        </Link>
      </div>
    );
  }

  if (data.status === 'unavailable') {
    return <p role="alert" className="p-6 text-secondary">Dashboard unavailable. An Owner session is required.</p>;
  }
  const { properties, filterPropId, setFilterPropId, globalMetrics, propMetrics, profitMargin,
    incomeTrendOptions, incomeTrendSeries, expenseBreakdownOptions, expenseBreakdownSeries } = data;

  return (
    <div className="pb-20 space-y-10">
      <p role="note" className="text-sm text-secondary">Legacy local records and calculations; revenue trend is an estimate from current totals, not verified historical data.</p>
      {/* SECTION 0: BUSINESS HEALTH + ALERTS + QUICK ACTIONS                   */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Business Health Score */}
        <div className="bg-card border border-border rounded-3xl p-6 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-warning" />
            <h2 className="text-sm font-bold text-primary-text uppercase tracking-widest">Business Health</h2>
          </div>
          {(() => {
            const occ = propMetrics.occupancyPercent || 0;
            const open = propMetrics.openComplaints || 0;
            const pending = globalMetrics.pendingRent || 0;
            const score = Math.max(0, Math.min(100, Math.round(occ * 0.5 + (open === 0 ? 30 : open < 3 ? 20 : 10) + (pending === 0 ? 20 : pending < 10000 ? 15 : 5))));
            const grade = score >= 85 ? { label: 'Excellent', color: 'text-success', bg: 'bg-success-bg' } : score >= 70 ? { label: 'Good', color: 'text-info', bg: 'bg-info-bg' } : score >= 55 ? { label: 'Fair', color: 'text-warning', bg: 'bg-warning-bg' } : { label: 'Needs Attention', color: 'text-danger', bg: 'bg-danger-bg' };
            return (
              <>
                <div className="flex items-end gap-3 mb-4">
                  <div className={`text-5xl sm:text-7xl font-black ${grade.color}`}>{score}</div>
                  <div className="text-secondary text-sm pb-2 font-medium">/100</div>
                </div>
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold ${grade.bg} ${grade.color}`}>
                  <Zap className="w-3.5 h-3.5" /> {grade.label}
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-xs text-secondary"><span>Occupancy</span><span className="text-primary-text font-medium">{occ}%</span></div>
                  <div className="w-full bg-page rounded-full h-1.5"><div className="h-1.5 rounded-full bg-info" style={{ width: `${occ}%` }} /></div>
                </div>
              </>
            );
          })()}
        </div>

        {/* Important Alerts */}
        <div className="bg-card border border-border rounded-3xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-danger" />
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest">Important Alerts</h2>
          </div>
          <div className="space-y-3">
            {propMetrics.openComplaints > 0 && (
              <Link href={routes.complaints} className="focus-visible:outline-2 focus-visible:outline-border-focus flex items-start gap-3 p-3 bg-danger-bg border border-border rounded-xl hover:border-danger motion-safe:transition-colors group">
                <AlertTriangle className="w-4 h-4 text-danger mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-primary">{propMetrics.openComplaints} Open Complaints</div>
                  <div className="text-xs text-secondary">Tenant issues need attention</div>
                </div>
                <ArrowRight className="w-4 h-4 text-secondary group-hover:text-danger motion-safe:transition-colors" />
              </Link>
            )}
            {propMetrics.pendingRent > 0 && (
              <Link href={routes.dues} className="focus-visible:outline-2 focus-visible:outline-border-focus flex items-start gap-3 p-3 bg-warning-bg border border-border rounded-xl hover:border-warning motion-safe:transition-colors group">
                <AlertTriangle className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-primary">₹{propMetrics.pendingRent.toLocaleString('en-IN')} Pending Rent</div>
                  <div className="text-xs text-secondary">Collect overdue payments</div>
                </div>
                <ArrowRight className="w-4 h-4 text-secondary group-hover:text-warning motion-safe:transition-colors" />
              </Link>
            )}
            {propMetrics.vacantBeds > 0 && (
              <Link href={routes.availableBeds} className="focus-visible:outline-2 focus-visible:outline-border-focus flex items-start gap-3 p-3 bg-info-bg border border-border rounded-xl hover:border-info motion-safe:transition-colors group">
                <Building2 className="w-4 h-4 text-info mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-primary">{propMetrics.vacantBeds} Vacant Beds</div>
                  <div className="text-xs text-secondary">Fill to improve revenue</div>
                </div>
                <ArrowRight className="w-4 h-4 text-secondary group-hover:text-info motion-safe:transition-colors" />
              </Link>
            )}
            {propMetrics.openComplaints === 0 && propMetrics.pendingRent === 0 && propMetrics.vacantBeds === 0 && (
              <div className="text-center py-8 text-success"><div className="text-3xl mb-2">✅</div><div className="font-semibold">All clear!</div><div className="text-xs text-secondary mt-1">No urgent issues</div></div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-card border border-border rounded-3xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-warning" />
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Add Student', href: routes.students, icon: Users, color: 'text-info', bg: 'bg-info-bg' },
              { label: 'View Finance', href: routes.rent, icon: BarChart, color: 'text-success', bg: 'bg-success-bg' },
              { label: 'Complaints', href: routes.complaints, icon: MessageSquare, color: 'text-warning', bg: 'bg-warning-bg' },
              { label: 'Notices', href: routes.notices, icon: Megaphone, color: 'text-primary', bg: 'bg-primary-subtle' },
              { label: 'Reports', href: routes.reports, icon: Activity, color: 'text-info', bg: 'bg-info-bg' },
              { label: 'Tax & Compliance', href: routes.accountsReports, icon: Shield, color: 'text-success', bg: 'bg-success-bg' },
            ].map(({ label, href, icon: Icon, color, bg }) => (
              <Link key={href} href={href} className="focus-visible:outline-2 focus-visible:outline-border-focus flex flex-col items-center gap-2 p-3 rounded-xl border border-border hover:border-primary motion-safe:transition-all hover:shadow-sm group text-center">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${bg} motion-safe:group-hover:scale-110 motion-safe:transition-transform`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <span className="text-xs font-semibold text-secondary group-hover:text-primary motion-safe:transition-colors leading-tight">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mb-6">
          <h1 className="text-3xl font-black text-primary tracking-tight">Executive Summary</h1>
          <p className="text-sm font-medium text-secondary uppercase tracking-wider mt-1">Global Financial Performance • {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* NET PROFIT CARD (HERO) */}
          <div className="lg:col-span-3 bg-card border border-border rounded-3xl p-8 md:p-10 text-primary-text shadow-sm relative overflow-hidden group">
            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div>
                <div className="flex items-center gap-3 mb-2 ">
                  <BarChart className="w-6 h-6" />
                  <h2 className="text-sm font-bold uppercase tracking-widest">True Net Profit</h2>
                </div>
                <div className="text-3xl sm:text-5xl md:text-7xl break-words font-black tracking-tighter">
                  ₹{globalMetrics.netProfit.toLocaleString('en-IN')}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-medium">
                  <div className={`px-3 py-1 rounded-full flex items-center gap-1.5 ${profitMargin >= 0 ? 'bg-success-bg text-success' : 'bg-danger-bg text-danger'}`}>
                    {profitMargin >= 0 ? <TrendingUp className="w-4 h-4"/> : <TrendingDown className="w-4 h-4"/>}
                    {profitMargin}% Margin
                  </div>
                  <span className="">After all expenses</span>
                </div>
              </div>
              
              <div className="flex flex-col gap-2 min-w-0 w-full md:w-auto bg-page rounded-2xl p-5 border border-border">
                <div className="text-xs font-bold  uppercase tracking-wider mb-1 border-b border-border pb-2">Profit Calculation</div>
                
                <div className="flex justify-between items-center text-sm font-medium">
                  <span className="">Total Revenue</span>
                  <span className="text-success">+ ₹{globalMetrics.thisMonthCollection.toLocaleString('en-IN')}</span>
                </div>
                
                {globalMetrics.expenseBreakdown.map((exp, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm font-medium">
                    <span className=" capitalize">{exp.category.replace('_', ' ')}</span>
                    <span className="text-danger">- ₹{exp.amount.toLocaleString('en-IN')}</span>
                  </div>
                ))}

                {globalMetrics.expenseBreakdown.length === 0 && (
                   <div className="text-xs  italic text-center py-2">No expenses yet</div>
                )}
                
                <div className="border-t border-border mt-1 pt-2 flex justify-between items-center text-base font-bold">
                  <span>Net Profit</span>
                  <span className={globalMetrics.netProfit >= 0 ? "text-success" : "text-danger"}>= ₹{globalMetrics.netProfit.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      {/* SECTION 2: EXPENSES & INCOME CHARTS                                   */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Where is my money going? (Expense Breakdown) */}
        <div className="lg:col-span-5 bg-card border border-border rounded-3xl p-6 shadow-sm hover:shadow-md motion-safe:transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-primary flex items-center gap-2">
                <PieChart className="w-5 h-5 text-warning" /> Expense Breakdown
              </h2>
              <p className="text-xs text-secondary mt-1">Where your money is going this month</p>
            </div>
          </div>
          
          {globalMetrics.expenseBreakdown && globalMetrics.expenseBreakdown.length > 0 ? (
            <div className="h-[280px] w-full flex items-center justify-center">
              {(typeof window !== 'undefined') && (
                <ReactApexChart options={expenseBreakdownOptions} series={expenseBreakdownSeries} type="donut" height={280} />
              )}
            </div>
          ) : (
            <div className="h-[280px] flex flex-col items-center justify-center text-secondary">
              <PieChart className="w-12 h-12 mb-3 " />
              <p className="font-medium">No expenses recorded yet</p>
            </div>
          )}
        </div>

        {/* Income Trend Chart */}
        <div className="lg:col-span-7 bg-card border border-border rounded-3xl p-6 shadow-sm hover:shadow-md motion-safe:transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-lg font-bold text-primary flex items-center gap-2">
                <Activity className="w-5 h-5 text-success" /> Revenue Health
              </h2>
              <p className="text-xs text-secondary mt-1">Collection vs Pending dues over time</p>
            </div>
          </div>
          <div className="h-[280px] w-full">
            {(typeof window !== 'undefined') && (
              <ReactApexChart options={incomeTrendOptions} series={incomeTrendSeries} type="area" height={280} />
            )}
          </div>
        </div>
      </section>

      <hr className="border-border" />
      {/* SECTION 3: PROPERTY SPECIFIC OPERATIONS                               */}
      <section className="space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
              <Building2 className="w-6 h-6 text-primary" />
              Operational View
            </h2>
            <p className="text-sm text-secondary mt-1">Drill down into specific branch metrics</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <Filter className="w-5 h-5 text-secondary" />
            <select
              aria-label="Select property for operational metrics"
              value={filterPropId}
              onChange={(e) => setFilterPropId(e.target.value)}
              className="bg-card border border-border text-primary font-bold rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary shadow-sm min-w-0 w-full sm:w-auto"
            >
              {properties.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>

        <OwnerDashboardOverviewStatCards propMetrics={propMetrics} />
      </section>

    </div>
  );
}
