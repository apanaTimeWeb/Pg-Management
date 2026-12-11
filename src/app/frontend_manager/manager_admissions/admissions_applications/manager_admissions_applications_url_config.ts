export const MANAGER_ADMISSIONS_APPLICATIONS_URL = '/frontend_manager/manager_admissions/admissions_applications' as const;
export const MANAGER_ADMISSIONS_STAGES = [
  { tab: 'applications', stage: 'Application', label: 'Applications' },
  { tab: 'verification', stage: 'Verification', label: 'Verification' },
  { tab: 'approved', stage: 'Approved', label: 'Approved' },
  { tab: 'rejected', stage: 'Rejected', label: 'Rejected' },
  { tab: 'waiting', stage: 'Waiting List', label: 'Waiting List' },
] as const;
