'use client';

import { Users, BarChart3 } from 'lucide-react';
import type { OwnerReportsBIData } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';

/** Original student metrics and top-five debtor list; retains per-row spg_users lookup at render time. */
export function OwnerReportsBusinessIntelligenceStudents({ data }: { data: OwnerReportsBIData }) {
  const { students } = data;
  return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-semibold text-primary flex items-center gap-2"><Users className="w-4 h-4 text-[#2D7D9A]" /> Student Overview</h2>
            {[
              { label: 'Total Students',   value: students.length },
              { label: 'Active',           value: students.filter(s => s.status === 'active').length },
              { label: 'On Notice',        value: students.filter(s => s.status === 'on_notice').length },
              { label: 'Avg Rent',         value: `₹${students.length > 0 ? Math.round(students.reduce((s, st) => s + st.rentAmount, 0) / students.length).toLocaleString('en-IN') : 0}` },
              { label: 'Total Dues',       value: `₹${students.reduce((s, st) => s + (st.duesAmount || 0), 0).toLocaleString('en-IN')}` },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                <span className="text-secondary text-sm">{label}</span>
                <span className="font-bold text-primary">{value}</span>
              </div>
            ))}
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 space-y-3">
            <h2 className="text-sm font-semibold text-primary flex items-center gap-2"><BarChart3 className="w-4 h-4 text-warning" /> Top Debtors</h2>
            {students.filter(s => s.duesAmount > 0).sort((a, b) => b.duesAmount - a.duesAmount).slice(0, 5).map(s => {
              const user = JSON.parse(localStorage.getItem('spg_users') || '[]').find((u: any) => u.id === s.userId);
              return (
                <div key={s.id} className="flex items-center justify-between gap-4 p-3 bg-page border border-border rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-danger-bg flex items-center justify-center text-danger text-xs font-bold shrink-0">
                    {user?.name?.charAt(0) || '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-primary truncate">{user?.name || s.userId}</div>
                    <div className="text-xs text-secondary">Room {s.roomId}</div>
                  </div>
                  <span className="text-danger font-bold text-sm shrink-0">₹{s.duesAmount.toLocaleString('en-IN')}</span>
                </div>
              );
            })}
            {students.filter(s => s.duesAmount > 0).length === 0 && <p className="text-secondary text-sm text-center py-8">🎉 No outstanding dues!</p>}
          </div>
        </div>
  );
}
