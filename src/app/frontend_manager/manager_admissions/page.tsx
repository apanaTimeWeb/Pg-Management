import { redirect } from 'next/navigation';
import { MANAGER_ENQUIRIES_URL } from '@/app/frontend_manager/manager_admissions/admissions_enquiries/config/manager_admissions_enquiries.url_config';
import { MANAGER_ADMISSIONS_APPLICATIONS_URL, MANAGER_ADMISSIONS_STAGES } from '@/app/frontend_manager/manager_admissions/admissions_applications/config/manager_admissions_applications.url_config';

export default async function ManagerAdmissionsPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { tab } = await searchParams;
  if (tab === 'enquiries') redirect(MANAGER_ENQUIRIES_URL);
  const stage = MANAGER_ADMISSIONS_STAGES.find(entry => entry.tab === tab);
  redirect(stage ? `${MANAGER_ADMISSIONS_APPLICATIONS_URL}?tab=${stage.tab}` : MANAGER_ADMISSIONS_APPLICATIONS_URL);
}
