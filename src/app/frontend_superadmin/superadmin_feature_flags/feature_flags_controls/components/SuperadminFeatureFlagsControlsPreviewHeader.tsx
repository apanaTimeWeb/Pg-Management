// RESPONSIBILITY: Header presentation within the owning preview capability.
'use client';
import { ToggleLeft, ShieldCheck, Zap } from 'lucide-react';

export function SuperadminFeatureFlagsControlsPreviewHeader({ enabledCount }: { enabledCount: number }) {
  return (
<div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <ToggleLeft className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
            <ToggleLeft className="w-8 h-8" /> System Configuration
          </h1>
          <p className="text-text-secondary font-medium max-w-xl">
            Preview global feature availability and example version information.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-2 bg-success-bg text-text-primary px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-success">
              <ShieldCheck className="w-4 h-4" /> Sample version: v14.6
            </div>
            <div className="inline-flex items-center gap-2 bg-bg-page px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-md shadow-sm border border-border">
              <Zap className="w-4 h-4" /> {enabledCount} preview flags enabled
            </div>
          </div>
        </div>
      </div>
  );
}
