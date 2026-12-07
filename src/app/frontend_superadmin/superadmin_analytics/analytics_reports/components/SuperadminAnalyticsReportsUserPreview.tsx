'use client';
import { Users } from 'lucide-react';

export function SuperadminAnalyticsReportsUserPreview() {
  return (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-success-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
                <Users className="w-6 h-6 text-success" /> User Analytics
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10 mb-8">
                {[
                  { label: 'Total Admins', value: '1,350', color: 'text-success' },
                  { label: 'Total Managers', value: '4,200', color: 'text-info' },
                  { label: 'Total Cooks', value: '850', color: 'text-warning' },
                  { label: 'Total Students', value: '45,100', color: 'text-text-primary' },
                ].map((stat, i) => (
                  <div key={i} className={`p-5 rounded-2xl border border-border bg-page hover:border-${stat.color.split('-')[1]}/30 motion-safe:transition-colors`}>
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">{stat.label}</p>
                    <h3 className={`text-2xl font-black ${stat.color}`}>{stat.value}</h3>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6 relative z-10">
                <div className="bg-page border border-border rounded-2xl p-6">
                  <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">User Status</h3>
                  <div className="flex items-center justify-center gap-8 h-40">
                    <div className="relative w-32 h-32 rounded-full border-8 border-success border-t-success border-r-success flex items-center justify-center">
                       <div className="text-center">
                         <span className="block text-xl font-black text-success">85%</span>
                         <span className="text-xs font-bold text-text-secondary">Active</span>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-success"></div><span className="text-sm font-bold text-text-secondary">Active (38.3k)</span></div>
                       <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-border"></div><span className="text-sm font-bold text-text-secondary">Inactive (6.8k)</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
  );
}
