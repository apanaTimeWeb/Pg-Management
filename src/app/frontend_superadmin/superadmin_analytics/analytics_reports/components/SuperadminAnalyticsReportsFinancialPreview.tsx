'use client';
import { DollarSign } from 'lucide-react';

export function SuperadminAnalyticsReportsFinancialPreview() {
  return (
            <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-warning-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center gap-2 relative z-10">
                <DollarSign className="w-6 h-6 text-warning" /> Financial Overview
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
                <div className="p-6 rounded-2xl border border-success/30 bg-success/5">
                  <p className="text-xs font-bold text-success uppercase tracking-wider mb-2">Total Revenue</p>
                  <h3 className="text-2xl font-black text-success">₹45.2 L</h3>
                  <p className="text-xs text-success/80 font-bold mt-2">+15% from last month</p>
                </div>
                <div className="p-6 rounded-2xl border border-theme-primary/30 bg-theme-primary/5">
                  <p className="text-xs font-bold text-theme-primary uppercase tracking-wider mb-2">Subscription Revenue</p>
                  <h3 className="text-2xl font-black text-theme-primary">₹38.5 L</h3>
                  <p className="text-xs text-theme-primary/80 font-bold mt-2">85% of total</p>
                </div>
                <div className="p-6 rounded-2xl border border-warning/30 bg-warning/5">
                  <p className="text-xs font-bold text-warning uppercase tracking-wider mb-2">Outstanding Dues</p>
                  <h3 className="text-2xl font-black text-warning">₹4.2 L</h3>
                  <p className="text-xs text-warning/80 font-bold mt-2">From 45 owners</p>
                </div>
                <div className="p-6 rounded-2xl border border-danger/30 bg-danger/5">
                  <p className="text-xs font-bold text-danger uppercase tracking-wider mb-2">Refunds & Failed</p>
                  <h3 className="text-2xl font-black text-danger">₹1.8 L</h3>
                  <p className="text-xs text-danger/80 font-bold mt-2">24 Failed txns</p>
                </div>
              </div>
            </div>
  );
}
