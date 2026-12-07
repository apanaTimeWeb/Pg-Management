'use client';
import { Package } from 'lucide-react';

export function SuperadminAnalyticsReportsSubscriptionPreview() {
  return (
            <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-purple-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center gap-2 relative z-10">
                <Package className="w-6 h-6 text-purple" /> Subscription Analytics
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 relative z-10 mb-8">
                {[
                  { label: 'New Subs', value: '342', trend: '+12%' },
                  { label: 'Renewals', value: '890', trend: '+5%' },
                  { label: 'Expired', value: '145', trend: '-2%' },
                  { label: 'Cancelled', value: '23', trend: '-1%' },
                  { label: 'Trial Conv.', value: '68%', trend: '+4%' },
                  { label: 'Total Active', value: '1,105', trend: '' },
                ].map((stat, i) => (
                  <div key={i} className="p-4 rounded-2xl border border-border/50 bg-bg-page flex flex-col items-center justify-center text-center hover:border-purple/30 motion-safe:transition-colors">
                    <p className="text-[10px] font-bold text-secondary uppercase tracking-wider mb-2">{stat.label}</p>
                    <h3 className="text-xl font-black text-purple">{stat.value}</h3>
                    {stat.trend && <p className={`text-[10px] font-bold mt-1 ${stat.trend.startsWith('+') ? 'text-success' : 'text-danger'}`}>{stat.trend}</p>}
                  </div>
                ))}
              </div>

              <div className="relative z-10 bg-bg-page border border-border/50 rounded-2xl p-6">
                <h3 className="font-bold text-primary mb-4">Plan Distribution</h3>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-1">
                      <span className="text-primary">Pro Plan</span>
                      <span className="text-theme-primary">60%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-border"><div className="h-full bg-theme-primary rounded-full w-[60%]"></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-1">
                      <span className="text-primary">Basic Plan</span>
                      <span className="text-info">30%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-border"><div className="h-full bg-info rounded-full w-[30%]"></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-1">
                      <span className="text-primary">Enterprise Plan</span>
                      <span className="text-warning">10%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-border"><div className="h-full bg-warning rounded-full w-[10%]"></div></div>
                  </div>
                </div>
              </div>
            </div>
  );
}
