'use client';

import React from 'react';
import {
  Building2,
  Users,
  Wallet,
  BedDouble,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ArrowRight,
  UserPlus,
  ClipboardCheck,
  DoorOpen
} from 'lucide-react';
import Link from 'next/link';
import { OWNER_DASHBOARD_OVERVIEW_ROUTES } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/config/owner_dashboard_overview.url_config';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';

export function OwnerDashboardOverviewExecutiveView() {
  const { properties, selectedPropertyId } = useOwnerPropertyContext();

  const selectedProperty = selectedPropertyId === 'all'
    ? { name: 'All Properties', location: 'Multiple Locations' }
    : properties.find(p => p.id === selectedPropertyId);

  return (
    <div className="w-full space-y-6">

      {/* Dynamic Header based on Context */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="p-3.5 bg-primary-subtle rounded-2xl shadow-sm">
            <Building2 className="w-8 h-8 text-primary-text" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-primary-text tracking-tight break-words">
              {selectedProperty?.name || 'My Properties'}
            </h1>
            <p className="text-sm font-semibold text-secondary flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success motion-safe:animate-pulse"></span>
              {selectedPropertyId === 'all' ? 'Consolidated Overview' : `Property Context Active`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/frontend_owner/admissions/enquiries" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus bg-card hover:bg-page border border-border text-primary-text px-4 py-2 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 motion-safe:transition-colors">
            <UserPlus className="w-4 h-4 text-primary-text" /> New Admission
          </Link>
          <Link href="/frontend_owner/fees_payments/rent" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus bg-primary-subtle hover:bg-page text-primary-text border border-border px-4 py-2 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 motion-safe:transition-colors">
            <Wallet className="w-4 h-4 text-primary-text" /> Collect Rent
          </Link>
        </div>
      </div>

      <p role="note" className="rounded-xl border border-border bg-card p-3 text-sm text-primary-text">
        Dashboard figures, activity and alerts below are legacy sample data, not live business records.
      </p>

      {/* Main Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:border-border-focus motion-safe:transition-colors group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-info-bg text-primary-text rounded-xl">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-primary-text bg-success-bg px-2 py-1 rounded-md">+12 this month</span>
          </div>
          <div>
            <span className="block text-sm font-bold text-secondary uppercase tracking-wider mb-1">Active Students</span>
            <h3 className="text-3xl font-black text-primary-text group-hover:text-primary-text motion-safe:transition-colors">
              {selectedPropertyId === 'all' ? '450' : '120'}
            </h3>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:border-border-focus motion-safe:transition-colors group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-purple-bg text-primary-text rounded-xl">
              <BedDouble className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-secondary">85% Occupancy</span>
          </div>
          <div>
            <span className="block text-sm font-bold text-secondary uppercase tracking-wider mb-1">Available Beds</span>
            <h3 className="text-3xl font-black text-primary-text group-hover:text-primary-text motion-safe:transition-colors">
              {selectedPropertyId === 'all' ? '65 / 515' : '12 / 132'}
            </h3>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:border-border-focus motion-safe:transition-colors group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-success-bg text-primary-text rounded-xl">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-primary-text bg-success-bg px-2 py-1 rounded-md">Expected: ₹4.5L</span>
          </div>
          <div>
            <span className="block text-sm font-bold text-secondary uppercase tracking-wider mb-1">Revenue (This Month)</span>
            <h3 className="text-3xl font-black text-primary-text group-hover:text-primary-text motion-safe:transition-colors">
              ₹3,15,000
            </h3>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:border-border-focus motion-safe:transition-colors group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-danger-bg text-primary-text rounded-xl">
              <TrendingDown className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-primary-text bg-danger-bg px-2 py-1 rounded-md">Pending Dues: ₹85k</span>
          </div>
          <div>
            <span className="block text-sm font-bold text-secondary uppercase tracking-wider mb-1">Total Expenses</span>
            <h3 className="text-3xl font-black text-primary-text group-hover:text-primary-text motion-safe:transition-colors">
              ₹1,42,000
            </h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Col: Admission & Student Pipeline */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-border bg-page flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-primary-text flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-primary-text" /> Admission & Student Pipeline
              </h2>
              <Link href="/frontend_owner/admissions/enquiries" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus text-xs font-bold text-primary-text hover:underline">View All</Link>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="border border-border rounded-xl p-4 text-center hover:bg-page motion-safe:transition-colors">
                  <span className="text-3xl font-black text-primary-text block mb-1">14</span>
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">New Enquiries</span>
                </div>
                <div className="border border-border rounded-xl p-4 text-center hover:bg-page motion-safe:transition-colors">
                  <span className="text-3xl font-black text-primary-text block mb-1">5</span>
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">Pending Verif.</span>
                </div>
                <div className="border border-border rounded-xl p-4 text-center hover:bg-page motion-safe:transition-colors">
                  <span className="text-3xl font-black text-primary-text block mb-1">3</span>
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">Ready to Check-in</span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xs font-bold text-secondary uppercase tracking-wider mb-3">Recent Admission Activity</h3>
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-page rounded-xl border border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-info-bg text-primary-text flex items-center justify-center font-bold">R</div>
                      <div>
                        <p className="text-sm font-bold text-primary-text">R. V.</p>
                        <p className="text-xs text-secondary font-medium">Applied for Double Sharing (AC)</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border bg-warning-bg text-primary-text border-border">
                      Doc Verif Pending
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-page rounded-xl border border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-success-bg text-primary-text flex items-center justify-center font-bold">A</div>
                      <div>
                        <p className="text-sm font-bold text-primary-text">A. S.</p>
                        <p className="text-xs text-secondary font-medium">Room 102 Allocated</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border bg-success-bg text-primary-text border-border">
                      Ready for Check-in
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Alerts & Operations */}
        <div className="space-y-6">

          <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-border bg-page">
              <h2 className="text-base font-bold text-primary-text flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-primary-text" /> Action Required
              </h2>
            </div>
            <div className="divide-y divide-border">
              <Link href={OWNER_DASHBOARD_OVERVIEW_ROUTES.complaints} className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus flex items-start gap-3 p-4 hover:bg-page motion-safe:transition-colors group">
                <div className="p-2 rounded-lg bg-danger-bg text-primary-text mt-0.5"><AlertTriangle className="w-4 h-4" /></div>
                <div>
                  <h4 className="text-sm font-bold text-primary-text group-hover:text-primary-text motion-safe:transition-colors">4 Unresolved Complaints</h4>
                  <p className="text-xs text-secondary font-medium mt-1">2 High priority AC issues pending for 48 hrs.</p>
                </div>
              </Link>
              <Link href="/frontend_owner/fees_payments/dues" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus flex items-start gap-3 p-4 hover:bg-page motion-safe:transition-colors group">
                <div className="p-2 rounded-lg bg-warning-bg text-primary-text mt-0.5"><Wallet className="w-4 h-4" /></div>
                <div>
                  <h4 className="text-sm font-bold text-primary-text group-hover:text-primary-text motion-safe:transition-colors">15 Overdue Payments</h4>
                  <p className="text-xs text-secondary font-medium mt-1">Rent pending for over 5 days. Reminders sent.</p>
                </div>
              </Link>
              <Link href="/frontend_owner/students/notice_period" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus flex items-start gap-3 p-4 hover:bg-page motion-safe:transition-colors group">
                <div className="p-2 rounded-lg bg-info-bg text-primary-text mt-0.5"><DoorOpen className="w-4 h-4" /></div>
                <div>
                  <h4 className="text-sm font-bold text-primary-text group-hover:text-primary-text motion-safe:transition-colors">3 Upcoming Check-outs</h4>
                  <p className="text-xs text-secondary font-medium mt-1">Deposit settlement required for Room 204, 301.</p>
                </div>
              </Link>
            </div>
            <div className="p-3 border-t border-border bg-page text-center">
              <Link href={OWNER_DASHBOARD_OVERVIEW_ROUTES.auditLogs} className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus text-xs font-bold text-primary-text hover:underline flex items-center justify-center gap-1">
                View All Audit Logs <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
