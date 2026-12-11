import type { AdmissionStage } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_types/ManagerAdmissionsApplicationsTypes';

export const getStageColor = (stage: AdmissionStage) => {
    switch (stage) {
      case 'Enquiry': return 'bg-info-bg text-primary-text border-info';
      case 'Application': return 'bg-warning-bg text-primary-text border-warning';
      case 'Verification': return 'bg-purple-bg text-primary-text border-purple';
      case 'Approved': return 'bg-success-bg text-primary-text border-success';
      case 'Waiting List': return 'bg-warning-bg text-primary-text border-warning';
      case 'Rejected': return 'bg-danger-bg text-primary-text border-danger';
    }
  };
