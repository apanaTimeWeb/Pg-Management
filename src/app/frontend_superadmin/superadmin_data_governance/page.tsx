// RESPONSIBILITY: Canonical domain entry with query-preserving route dispatch.
import { redirect } from 'next/navigation';
import { SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/config/superadmin_data_governance_records.url_config';
import { SUPERADMIN_DATA_GOVERNANCE_DUPLICATES_ROUTES } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/config/superadmin_data_governance_duplicates.url_config';
export default async function SuperadminDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  if(query.get('tab')==='duplicates'){query.delete('tab');redirect(SUPERADMIN_DATA_GOVERNANCE_DUPLICATES_ROUTES.root+(query.size?'?'+query.toString():''));}
  const suffix = query.toString();
  redirect(SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES.screen + (suffix ? '?' + suffix : ''));
}
