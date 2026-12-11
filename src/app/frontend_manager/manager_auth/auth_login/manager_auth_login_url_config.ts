// Existing route entries only. Do not change pathname semantics without guard closure.
export const MANAGER_AUTH_LOGIN_ROUTES = { page: '/frontend_manager/manager_login', legacy: '/manager/login', home: '/', firstLogin: '/manager/first-login', dashboard: '/manager/dashboard' } as const;
// No verified module-owned HTTP endpoints; existing synchronous/mock services unchanged.
export const MANAGER_AUTH_LOGIN_API = {} as const;
