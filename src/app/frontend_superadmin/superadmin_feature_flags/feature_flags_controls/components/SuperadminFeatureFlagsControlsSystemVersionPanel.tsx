// RESPONSIBILITY: System Version Panel presentation within the owning preview capability.
'use client';
import { Server, RotateCw, GitBranch, ArrowUpCircle, DownloadCloud, ShieldCheck, Zap } from 'lucide-react';

export function SuperadminFeatureFlagsControlsSystemVersionPanel() {
  return (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-success-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2"><Server className="w-6 h-6 text-success" /> System & Versioning</div>
                <button disabled type="button" title="Unavailable: verified service or workflow required" className="flex items-center gap-2 px-4 py-2 bg-primary-subtle text-text-primary border border-border text-sm font-bold rounded-xl shadow-md hover:bg-overlay motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                  <RotateCw className="w-4 h-4" /> Check for Updates
                </button>
              </h2>
              
              <div className="space-y-8 relative z-10">
                {/* Sample Version Card */}
                <div className="p-6 bg-success-bg border border-success rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="w-14 h-14 bg-success-bg text-text-primary border border-success rounded-xl flex items-center justify-center shrink-0">
                      <GitBranch className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-success uppercase tracking-wider mb-1">Current Version</p>
                      <h3 className="text-2xl font-black text-success">v14.6.0 (Stable)</h3>
                      <p className="text-sm font-medium text-text-secondary mt-0.5">Sample update date: 1 Oct 2026, 03:00 AM</p>
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-success-bg text-text-primary border border-success font-bold rounded-lg text-sm self-start sm:self-center shadow-sm">
                    Sample status: up to date
                  </div>
                </div>

                {/* Available Update */}
                <div className="p-6 bg-page border border-border hover:border-border-focus motion-safe:transition-colors rounded-2xl">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <ArrowUpCircle className="w-6 h-6 text-text-primary" />
                      <h3 className="font-bold text-text-primary text-lg">Example update: v14.7.0 (Beta)</h3>
                    </div>
                    <span className="text-xs font-bold bg-primary-subtle text-text-primary px-3 py-1 rounded-full">Optional</span>
                  </div>
                  <p className="text-sm text-text-secondary font-medium mb-4">This update includes the new AI Insights engine and minor UI improvements for the Student Dashboard.</p>
                  <div className="flex items-center gap-4">
                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="bg-page border border-border hover:border-border-focus hover:text-text-primary text-text-primary px-5 py-2 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-all text-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                      <DownloadCloud className="w-4 h-4" /> Download & Install
                    </button>
                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="text-text-primary font-bold text-sm hover:underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Read Changelog</button>
                  </div>
                </div>

                {/* Release Notes */}
                <div className="pt-4 border-t border-border">
                  <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">Release Notes (v14.6)</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-success shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-text-primary text-sm">Security Patch</p>
                        <p className="text-xs text-text-secondary font-medium">Upgraded JWT token expiration handling.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Zap className="w-5 h-5 text-warning shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-text-primary text-sm">Performance Boost</p>
                        <p className="text-xs text-text-secondary font-medium">Database query optimization for Dashboard KPI cards.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
  );
}
