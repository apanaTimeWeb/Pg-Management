'use client';
import { Building2, MapPin } from 'lucide-react';

export function SuperadminAnalyticsReportsPgPreview() {
  return (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-info-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2"><Building2 className="w-6 h-6 text-info" /> PG Analytics</div>
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 relative z-10 mb-8">
                {[
                  { label: 'Total PGs', value: '1,240', color: 'text-info', bg: 'bg-info-bg' },
                  { label: 'Active', value: '1,105', color: 'text-success', bg: 'bg-success-bg' },
                  { label: 'New (This Month)', value: '+45', color: 'text-text-primary', bg: 'bg-primary-subtle' },
                  { label: 'Suspended', value: '25', color: 'text-danger', bg: 'bg-danger-bg' },
                  { label: 'Expired', value: '65', color: 'text-warning', bg: 'bg-warning-bg' },
                ].map((stat, i) => (
                  <div key={i} className={`p-4 rounded-2xl border border-border bg-page flex flex-col justify-center items-center text-center`}>
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">{stat.label}</p>
                    <h3 className={`text-2xl font-black ${stat.color}`}>{stat.value}</h3>
                  </div>
                ))}
              </div>

              <div className="relative z-10">
                <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2"><MapPin className="w-5 h-5 text-text-primary" /> City/State-wise Distribution</h3>
                <div className="bg-page border border-border rounded-2xl p-6">
                  {/* Mock Chart Area */}
                  <div className="h-48 w-full flex items-end justify-around gap-2 px-4 pb-2 border-b border-border">
                    {[
                      { city: 'Delhi', height: '80%' },
                      { city: 'Bangalore', height: '60%' },
                      { city: 'Pune', height: '40%' },
                      { city: 'Mumbai', height: '30%' },
                      { city: 'Noida', height: '50%' },
                    ].map((bar, i) => (
                      <div key={i} className="flex flex-col items-center gap-2 w-full group cursor-pointer">
                        <div className="w-full max-w-[40px] bg-info hover:bg-info motion-safe:transition-colors rounded-t-md relative group" style={{ height: bar.height }}>
                           <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-card border border-border shadow-md text-xs font-bold px-2 py-1 rounded motion-safe:transition-opacity pointer-events-none opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
                             {bar.height}
                           </div>
                        </div>
                        <span className="text-xs font-bold text-text-secondary">{bar.city}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
  );
}
