// @ts-nocheck
// DATA FLOW: [AI_TODO: Document data flow direction for SuperadminUseSuperAdminFeatureFlagsData.ts]
'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';

import { MOCK_OWNERS } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/mocks/superadmin_feature_flags_controls_mock_owners';

import type { SuperAdminFeatureFlagOwner } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/types/SuperAdminFeatureFlags.types';

export function SuperadminUseSuperAdminFeatureFlagsData() {
  const [owners, setOwners] = useState<SuperAdminFeatureFlagOwner[]>(MOCK_OWNERS as unknown as SuperAdminFeatureFlagOwner[]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  
  
  const availableFeatures = ['whatsapp_alerts', 'custom_domain', 'smart_meters', 'payment_gateway'];

  useEffect(() => {
    setOwners(MOCK_OWNERS as unknown as SuperAdminFeatureFlagOwner[]);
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


