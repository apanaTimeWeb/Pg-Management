'use client';
import { useRouter } from 'next/navigation';
import { SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES, SUPERADMIN_DATA_GOVERNANCE_RECORDS_LOCAL_TABS } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/config/superadmin_data_governance_records.url_config';
import { SuperadminDataGovernanceRecordsMain } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/components/SuperadminDataGovernanceRecordsMain';
import type { SuperadminDataGovernanceRecordsHostInput } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/contracts/host-stubs';

export function SuperadminDataGovernanceRecordsRouteHost(input: Omit<SuperadminDataGovernanceRecordsHostInput, 'onNavigate' | 'onViewChange'>) {
  const router = useRouter();
  return <SuperadminDataGovernanceRecordsMain {...input} onNavigate={href => router.push(href)} onViewChange={next => {
    if (SUPERADMIN_DATA_GOVERNANCE_RECORDS_LOCAL_TABS.some(tab => tab === next)) router.push(SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES.screen + '?view=workspace&tab=' + encodeURIComponent(next));
  }}/>;
}
