'use client';

import { CheckCircle } from 'lucide-react';

/** Original stored notices toast presentation. */
export function OwnerNoticesAnnouncementsToast({ toast }: { toast: string }) {
  return (
    <>
{toast && (
        <div className="fixed top-4 right-4 z-50 bg-success text-white px-5 py-3 rounded-xl shadow-2xl text-sm font-medium flex items-center gap-2 animate-in slide-in-from-top-2">
          <CheckCircle className="w-4 h-4" /> {toast}
        </div>
      )}
    </>
  );
}
