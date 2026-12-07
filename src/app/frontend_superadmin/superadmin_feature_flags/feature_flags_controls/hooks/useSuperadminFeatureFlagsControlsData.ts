// DATA FLOW: Existing owner fixtures → minimal display projection → search; no entitlement mutation.
'use client';

import { useState } from 'react';
import { toast } from 'sonner';

import { MOCK_OWNERS } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/mocks/superadmin_feature_flags_controls_mock_owners';

import type { SuperadminFeatureFlagsControlsOwner } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/types/superadmin_feature_flags_controls.types';

export function useSuperadminFeatureFlagsControlsData() {
  const [owners] = useState<SuperadminFeatureFlagsControlsOwner[]>(()=>MOCK_OWNERS.map(({id,businessName,planId})=>({id,businessName,planId})));
  const loading = false;
  const [search, setSearch] = useState('');
  
  
  const availableFeatures = ['whatsapp_alerts', 'custom_domain', 'smart_meters', 'payment_gateway'];


  const handleToggle = (_ownerId: string, _feature: string) => {
    toast.error('Owner feature entitlements require a verified service. No changes were made.', { id: 'superadmin-feature_flags_controls-entitlements-unavailable' });
  };

  const filtered = owners.filter(o => {
    if (!search) return true;
    return o.businessName?.toLowerCase().includes(search.toLowerCase());
  });

  return {
    filtered,
    loading,
    search,
    setSearch,
    handleToggle,
    availableFeatures
  };
}


