export const MANAGER_COMPLAINTS_CASES_ROUTES = { domain: '/frontend_manager/manager_complaints', page: '/frontend_manager/manager_complaints/complaints_cases', legacy: '/manager/complaints', detail: (id: string) => '/frontend_manager/manager_complaints/complaints_cases/' + encodeURIComponent(id) } as const;
// No verified module-owned HTTP endpoints; existing synchronous/mock services unchanged.
export const MANAGER_COMPLAINTS_CASES_API = {} as const;
