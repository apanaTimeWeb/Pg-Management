export const MANAGER_ENQUIRIES_URL = '/frontend_manager/manager_admissions/admissions_enquiries' as const;
export const MANAGER_ENQUIRIES_CHECK_IN_URL = '/frontend_manager/manager_check_in' as const;

export const MANAGER_ADMISSIONS_ENQUIRIES_ROUTES = { root: MANAGER_ENQUIRIES_URL, link1: MANAGER_ENQUIRIES_CHECK_IN_URL } as const;
// No verified module-owned HTTP endpoints; existing synchronous/mock services unchanged.
export const MANAGER_ADMISSIONS_ENQUIRIES_API = {} as const;
