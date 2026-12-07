'use client';
import { CopyX, Merge } from 'lucide-react';
import { SuperadminDataGovernanceDuplicatesDetect } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/components/SuperadminDataGovernanceDuplicatesDetect';
import { SuperadminDataGovernanceDuplicatesReview } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/components/SuperadminDataGovernanceDuplicatesReview';
import { useSuperadminDataGovernanceDuplicatesStage } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/hooks/useSuperadminDataGovernanceDuplicatesStage';
import type { SuperadminDataGovernanceDuplicatesPreviewInput } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/contracts/host-stubs';
export function SuperadminDataGovernanceDuplicatesScreen({ initialStage }: SuperadminDataGovernanceDuplicatesPreviewInput = {}) {const {stage:duplicateStage,showDetect,showReview}=useSuperadminDataGovernanceDuplicatesStage(initialStage); return <section className="space-y-4"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Source-derived duplicate-review demonstration. No database scan, merge or rejection is executed.</p>
  <div className="bg-card border border-border rounded-3xl p-4 sm:p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-warning-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center justify-between relative z-10">
      <div className="flex items-center gap-2"><CopyX className="w-6 h-6 text-warning" /> Duplicate Management</div>
    </h2>
    
    <div className="space-y-6 relative z-10">
      {/* Stage Indicators */}
      <div className="flex flex-wrap gap-2 p-1 bg-bg-page border border-border rounded-xl mb-6">
        <button type="button" aria-pressed={duplicateStage === 'detect'} onClick={() => showDetect()} className={`flex-1 py-2 text-sm font-bold rounded-lg motion-safe:transition-colors ${duplicateStage === 'detect' ? 'bg-card text-warning shadow-sm border border-border' : 'text-text-secondary hover:text-text-primary'}`}>
          1. Detect
        </button>
        <button type="button" aria-pressed={duplicateStage === 'review'} onClick={() => showReview()} className={`flex-1 py-2 text-sm font-bold rounded-lg motion-safe:transition-colors ${duplicateStage === 'review' ? 'bg-card text-warning shadow-sm border border-border' : 'text-text-secondary hover:text-text-primary'}`}>
          2. Review & Merge
        </button>
      </div>

{duplicateStage === 'detect' && <SuperadminDataGovernanceDuplicatesDetect onReview={showReview} />}

{duplicateStage === 'review' && <SuperadminDataGovernanceDuplicatesReview onBack={showDetect} />}
    </div>
  </div>
</section>;}
