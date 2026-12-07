'use client';
import { Search } from 'lucide-react';
export function SuperadminDataGovernanceDuplicatesDetect({onReview}:{onReview:()=>void}) {return (
  <div className="space-y-6 motion-safe:animate-in motion-safe:fade-in">
    <div className="p-8 text-center border-2 border-dashed border-warning bg-warning-bg rounded-2xl">
      <Search className="w-12 h-12 text-warning mx-auto mb-4 motion-safe:animate-pulse" />
      <h3 className="text-xl font-bold text-text-primary mb-2">Scan for Duplicates</h3>
      <p className="text-sm text-text-secondary font-medium max-w-md mx-auto mb-6">Preview the existing example duplicate comparison. Live database scanning is not connected.</p>
      <button onClick={() => onReview()} className="bg-warning-bg text-text-primary border border-warning hover:bg-overlay px-8 py-3 rounded-xl font-bold inline-flex items-center gap-2 motion-safe:transition-all shadow-md focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
        <Search className="w-5 h-5" /> Preview Global Scan
      </button>
    </div>
  </div>
);}
