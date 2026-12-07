'use client';
import { AlertTriangle, Merge, XCircle, Users } from 'lucide-react';
export function SuperadminDataGovernanceDuplicatesReview({onBack}:{onBack:()=>void}) {return <div className="space-y-4"><button type="button" onClick={onBack} className="min-h-[44px] rounded-md border border-border px-3 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Return to detection</button>
  <div className="space-y-6 motion-safe:animate-in motion-safe:slide-in-from-right-4">
    <div className="flex items-center justify-between bg-warning-bg border border-warning p-4 rounded-xl">
      <div className="flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-warning" />
        <span className="font-bold text-warning text-sm">Sample: 1 Potential Duplicate Set</span>
      </div>
    </div>

    {/* Duplicate Set Card */}
    <div className="bg-page border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
        <h3 className="font-bold text-text-primary flex items-center gap-2"><Users className="w-5 h-5 text-info" /> User Duplicate (Mobile Number Clash)</h3>
        <span className="bg-danger-bg text-danger text-xs font-bold px-3 py-1 rounded-full">High Confidence (98%)</span>
      </div>
      
      <div className="flex flex-col gap-6">
        {/* Record A */}
        <div className="bg-card border border-border p-4 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-text-secondary bg-page px-2 py-1 rounded">Record A (Master)</span>
            <span className="text-xs text-text-secondary">Created: 1 Oct 2026</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between border-b border-border pb-1">
              <span className="text-sm text-text-secondary">Name:</span>
              <span className="text-sm font-bold text-primary">Rahul Sharma</span>
            </div>
            <div className="flex justify-between border-b border-danger pb-1 bg-danger-bg px-1 -mx-1 rounded">
              <span className="text-sm text-text-secondary">Mobile:</span>
              <span className="text-sm font-bold text-danger">+91 9876543210</span>
            </div>
            <div className="flex justify-between border-b border-border pb-1">
              <span className="text-sm text-text-secondary">Email:</span>
              <span className="text-sm font-bold text-primary">rahul.s@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Record B */}
        <div className="bg-card border border-border p-4 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-text-secondary bg-page px-2 py-1 rounded">Record B (Duplicate)</span>
            <span className="text-xs text-text-secondary">Created: 3 Oct 2026</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between border-b border-border pb-1">
              <span className="text-sm text-text-secondary">Name:</span>
              <span className="text-sm font-bold text-primary">Rahul K. Sharma</span>
            </div>
            <div className="flex justify-between border-b border-danger pb-1 bg-danger-bg px-1 -mx-1 rounded">
              <span className="text-sm text-text-secondary">Mobile:</span>
              <span className="text-sm font-bold text-danger">+91 9876543210</span>
            </div>
            <div className="flex justify-between border-b border-border pb-1">
              <span className="text-sm text-text-secondary">Email:</span>
              <span className="text-sm font-bold text-primary">None</span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 mt-6 pt-4 border-t border-border">
        <button disabled title="Unavailable: verified merge contract required" className="bg-primary-subtle hover:bg-overlay text-text-primary border border-border px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 motion-safe:transition-all flex-1 shadow-md focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          <Merge className="w-5 h-5" /> Merge into Record A (unavailable)
        </button>
        <button disabled title="Unavailable: verified merge contract required" className="bg-danger-bg hover:bg-overlay text-text-primary border border-danger px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 motion-safe:transition-all flex-1 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          <XCircle className="w-5 h-5" /> Reject Duplicate (unavailable)
        </button>
      </div>
    </div>
  </div>
</div>;}
