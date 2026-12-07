'use client';
import { useRouter } from 'next/navigation';
import { SuperadminDataGovernanceRecordsMain } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/components/SuperadminDataGovernanceRecordsMain';
import type { SuperadminDataGovernanceRecordsHostInput } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/contracts/host-stubs';

export function SuperadminDataGovernanceRecordsRouteHost(input: Omit<SuperadminDataGovernanceRecordsHostInput, 'onNavigate'>) {
  const router = useRouter();
  return <SuperadminDataGovernanceRecordsMain {...input} onNavigate={href => router.push(href)}/>;
}
