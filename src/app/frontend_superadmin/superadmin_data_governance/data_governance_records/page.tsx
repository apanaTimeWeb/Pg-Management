import { resolveSuperadminSourceView, superadminExtractedWorkflowHref } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES, SUPERADMIN_DATA_GOVERNANCE_RECORDS_SOURCE_TABS } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/config/superadmin_data_governance_records.url_config';
import { SUPERADMIN_DATA_GOVERNANCE_DUPLICATES_ROUTES } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/config/superadmin_data_governance_duplicates.url_config';
import SuperadminDataGovernanceRecordsLegacy from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/components/SuperadminDataGovernanceRecordsLegacy';
import { SuperadminDataGovernanceRecordsRouteHost } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/components/SuperadminDataGovernanceRecordsRouteHost';
export default async function SuperadminDataGovernanceRecordsPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){const params=await searchParams;
  const { workspace, tab } = resolveSuperadminSourceView(params, SUPERADMIN_DATA_GOVERNANCE_RECORDS_SOURCE_TABS);
  if (workspace && tab === 'duplicates') redirect(superadminExtractedWorkflowHref(SUPERADMIN_DATA_GOVERNANCE_DUPLICATES_ROUTES.root, params));
  return <section className="space-y-4"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing demonstration only. Live import/export and database operations are not connected.</p><Link href={SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES.screen+(workspace?'?view=records':'?view=workspace')} className="underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">{workspace?'Open archived sample records':'Open data governance workspace'}</Link><Suspense fallback={<p role="status">Loading…</p>}>{!workspace?<SuperadminDataGovernanceRecordsLegacy/>:<SuperadminDataGovernanceRecordsRouteHost tab={tab} navigation={{duplicatesHref: SUPERADMIN_DATA_GOVERNANCE_DUPLICATES_ROUTES.root}}/>}</Suspense></section>;}
