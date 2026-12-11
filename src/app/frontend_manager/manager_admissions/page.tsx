import { redirect } from 'next/navigation';
import { MANAGER_ENQUIRIES_URL } from '@/app/frontend_manager/manager_admissions/admissions_enquiries/manager_admissions_enquiries_url_config';
import { MANAGER_ADMISSIONS_APPLICATIONS_URL } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_url_config';
import { MANAGER_ADMISSIONS_STAGES } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_constants/ManagerAdmissionsApplicationsConstants';

export default async function ManagerAdmissionsPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { tab } = await searchParams;
  if (tab === 'enquiries') redirect(MANAGER_ENQUIRIES_URL);
  const stage = MANAGER_ADMISSIONS_STAGES.find(entry => entry.tab === tab);
  redirect(stage ? `${MANAGER_ADMISSIONS_APPLICATIONS_URL}?tab=${stage.tab}` : MANAGER_ADMISSIONS_APPLICATIONS_URL);
}
