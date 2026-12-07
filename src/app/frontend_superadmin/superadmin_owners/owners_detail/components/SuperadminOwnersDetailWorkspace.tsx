'use client';

import React from 'react';
import { SuperadminOwnersDetailResetPreviewDialog } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/components/SuperadminOwnersDetailResetPreviewDialog';
import type { SuperadminOwnersDetailHostInput } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/contracts/host-stubs';

import { useSuperadminOwnersDetailData } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/hooks/useSuperadminOwnersDetailData';
import { useSuperadminOwnersDetailActions } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/hooks/useSuperadminOwnersDetailActions';
import { SuperadminOwnersDetailHeader } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/components/SuperadminOwnersDetailHeader';
import { SuperadminOwnersDetailSidebar } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/components/SuperadminOwnersDetailSidebar';
import { SuperadminOwnersDetailMain } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/components/SuperadminOwnersDetailMain';

export function SuperadminOwnersDetailWorkspace({ id, backLink }: SuperadminOwnersDetailHostInput) {

  const { data, loading, refetch } = useSuperadminOwnersDetailData(id);
  const actionsHook = useSuperadminOwnersDetailActions(id, refetch, data?.user?.status);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-text-secondary">
        Loading 360 view...
      </div>
    );
  }

  if (!data) return <section role="status" className="rounded-lg border border-border bg-card p-6"><h1 className="text-xl font-semibold text-text-primary">Owner not found</h1><p className="text-sm text-text-secondary">No matching owner exists in the current demonstration fixture. No other owner's record will be shown.</p></section>;
  return (
    <div className="w-full space-y-6 pb-20">
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing owner detail demonstration; verified account, usage and mutation services are not connected.</p>
      {actionsHook.notice && <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-primary">{actionsHook.notice}</p>}
      <SuperadminOwnersDetailHeader data={data} backLink={backLink} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: Actions & Contact */}
        <div className="lg:col-span-1">
          <SuperadminOwnersDetailSidebar 
            data={data}
            onResetPasswordClick={() => actionsHook.setResetModal(true)}
            onToggleStatus={actionsHook.handleToggleStatus}
            onAddNote={actionsHook.handleAddNote}
          />
        </div>

        {/* Right Col: Usage & Lists */}
        <div className="lg:col-span-2">
          <SuperadminOwnersDetailMain data={data} />
        </div>
      </div>

      <SuperadminOwnersDetailResetPreviewDialog open={actionsHook.resetModal} onClose={() => actionsHook.setResetModal(false)} onConfirm={() => actionsHook.handleResetPassword('')} />
    </div>
  );
}
