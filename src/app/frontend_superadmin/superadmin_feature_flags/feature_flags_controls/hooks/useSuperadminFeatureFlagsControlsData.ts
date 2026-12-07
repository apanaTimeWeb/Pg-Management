// @ts-nocheck
// DATA FLOW: [AI_TODO: Document data flow direction for useSuperadminFeatureFlagsControlsData.ts]
'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';

import { MOCK_OWNERS } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/mocks/superadmin_feature_flags_controls_mock_owners';

import type { SuperadminFeatureFlagsControlsOwner } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/types/SuperadminFeatureFlagsControls.types';

export function useSuperadminFeatureFlagsControlsData() {
  const [owners, setOwners] = useState<SuperadminFeatureFlagsControlsOwner[]>(MOCK_OWNERS as unknown as SuperadminFeatureFlagsControlsOwner[]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  
  
  const availableFeatures = ['whatsapp_alerts', 'custom_domain', 'smart_meters', 'payment_gateway'];

  useEffect(() => {
    setOwners(MOCK_OWNERS as unknown as SuperadminFeatureFlagsControlsOwner[]);
    setLoading(false);
  }, []);

  const handleToggle = (ownerId: string, feature: string) => {
    // In a real system, this would call an API.
    // For now, we simulate success.
    // showToast(`Toggled ${feature.replace('_', ' ')} for owner ${ownerId}`, 'info');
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


