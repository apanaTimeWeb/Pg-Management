import type { AdmissionStage } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_types/ManagerAdmissionsApplicationsTypes';

export const getStageColor = (stage: AdmissionStage) => {
    switch (stage) {
      case 'Enquiry': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Application': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Verification': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Approved': return 'bg-green-100 text-green-700 border-green-200';
      case 'Waiting List': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
    }
  };
