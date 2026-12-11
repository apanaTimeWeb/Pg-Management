import ManagerAdmissionsMain from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_components/ManagerAdmissionsApplicationsMain';
import { MANAGER_ADMISSIONS_STAGES } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_constants/ManagerAdmissionsApplicationsConstants';
import type { AdmissionStage } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_types/ManagerAdmissionsApplicationsTypes';

export default async function ManagerAdmissionsApplicationsPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { tab } = await searchParams;
  const initialStage: 'All' | AdmissionStage = MANAGER_ADMISSIONS_STAGES.find(entry => entry.tab === tab)?.stage ?? 'All';
  return <ManagerAdmissionsMain initialStage={initialStage} />;
}
