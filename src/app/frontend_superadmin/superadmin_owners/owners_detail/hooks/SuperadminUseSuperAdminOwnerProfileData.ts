// @ts-nocheck
// DATA FLOW: [AI_TODO: Document data flow direction for SuperadminUseSuperAdminOwnerProfileData.ts]
'use client';

import { useState, useEffect } from 'react';
import { MOCK_OWNERS } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/mocks/superadmin_owners_detail_mock_owners';
import { MOCK_REQUESTS } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/mocks/superadmin_owners_detail_mock_requests';
import { MOCK_PLANS } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/mocks/superadmin_owners_detail_mock_plans';
import { MOCK_TICKETS } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/mocks/superadmin_owners_detail_mock_tickets';
import { MOCK_DASHBOARD_STATS } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/mocks/superadmin_owners_detail_mock_dashboard_stats';

import { useRouter } from 'next/navigation';

import { ownersApi } from '@/app/frontend_owner/owner_lib/owner_api/owners';

import type { Owner360Data } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/types/SuperAdminOwners.types';

export function SuperadminUseSuperAdminOwnerProfileData(id: string) {
  const router = useRouter();
  const [data, setData] = useState<Owner360Data | null>({ owner: MOCK_OWNERS.find(o => o.id === id) || MOCK_OWNERS[0], user: { status: 'Active' }, properties: [], managersCount: 2, studentsCount: 45, recentPayments: [], tickets: [] } as any);
  const [loading, setLoading] = useState(false);

  const loadData = () => {
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [id, router]);

  return { data, loading, refetch: loadData };
}
