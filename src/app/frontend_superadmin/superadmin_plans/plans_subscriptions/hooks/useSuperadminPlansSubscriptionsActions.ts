// DATA FLOW: Existing draft → source validation → legacy local adapter → refresh on success.
'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { superadminPlansSubscriptionsLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/schemas/superadmin_plans_subscriptions_legacy_draft.schemas';

import { plansApi, SuperadminPlansLocalAuditWriteError } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/api/superadmin_plans_subscriptions.api';

import type { SuperadminPlansSubscriptionsPlan, SuperadminPlansSubscriptionsLegacyDraft } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/types/superadmin_plans_subscriptions.types';

export function useSuperadminPlansSubscriptionsActions(refetch: () => void) {
  const [editPlan, setEditPlan] = useState<SuperadminPlansSubscriptionsPlan | null>(null);

  const handleSave = (input: SuperadminPlansSubscriptionsLegacyDraft | React.FormEvent) => {
    const legacyEvent = 'preventDefault' in input;
    if (legacyEvent) input.preventDefault();
    if (!editPlan) return;
    
    const parsed = superadminPlansSubscriptionsLegacyDraftSchema.safeParse(legacyEvent ? editPlan : input);
    if (!parsed.success) { toast.error('Enter a valid price and positive whole-number limits.', { id: 'superadmin-plans_subscriptions-invalid-draft' }); return; }
    try {
      plansApi.updatePlan(editPlan.id, parsed.data);
      setEditPlan(null);
      refetch();
      toast.success('Local demonstration plan updated.', { id: 'superadmin-plans_subscriptions-saved' });
    } catch (error) {
      if (error instanceof SuperadminPlansLocalAuditWriteError) { setEditPlan(null); refetch(); toast.error(error.message, { id: 'superadmin-plans_subscriptions-audit-failed' }); }
      else toast.error('Local demonstration plan could not be updated.', { id: 'superadmin-plans_subscriptions-save-failed' });
    }
  };

  return {
    editPlan,
    setEditPlan,
    handleSave
  };
}
