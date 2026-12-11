// Existing route entries only. Do not change pathname semantics without guard closure.
export const MANAGER_AUTH_FIRST_LOGIN_ROUTES = { page: '/frontend_manager/manager_first_login', legacy: '/manager/first-login', home: '/', dashboard: '/frontend_manager/manager_dashboard' } as const;
// No verified module-owned HTTP endpoints; existing synchronous/mock services unchanged.
export const MANAGER_AUTH_FIRST_LOGIN_API = {} as const;
