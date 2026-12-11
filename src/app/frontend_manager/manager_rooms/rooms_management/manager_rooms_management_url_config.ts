/** Canonical route and existing aliases. No verified HTTP endpoint supplied. */
export const MANAGER_ROOMS_MANAGEMENT_ROUTES = { page: '/frontend_manager/manager_rooms/rooms_management', domain: '/frontend_manager/manager_rooms', legacy: '/manager/rooms', room: (id: string) => '/frontend_manager/manager_rooms/rooms_management?roomId=' + encodeURIComponent(id) } as const;
export const MANAGER_ROOMS_MANAGEMENT_API = {} as const;
