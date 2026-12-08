import type { AdminAccommodationPropertiesRequest, AdminAccommodationPropertiesScope } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/types/admin_accommodation_properties.types';
function all(scope: AdminAccommodationPropertiesScope, environment: 'production' | 'test') {
  return ['admin_accommodation_properties', environment, scope.tenantId, scope.branchId, scope.userId, scope.ownerId] as const;
}
export const ADMIN_ACCOMMODATION_PROPERTIES_QUERY_KEYS = {
  all,
  list: (scope: AdminAccommodationPropertiesScope, environment: 'production' | 'test') => [...all(scope,environment),'list'] as const,
  detail: (scope: AdminAccommodationPropertiesScope, propertyId: string, environment: 'production' | 'test') => [...all(scope,environment),'detail',propertyId] as const,
  quota: (scope: AdminAccommodationPropertiesScope, environment: 'production' | 'test') => [...all(scope,environment),'quota'] as const,
  request: (request: AdminAccommodationPropertiesRequest, environment: 'production' | 'test') => request.kind === 'list' ? [...all(request.scope,environment),'list'] as const : [...all(request.scope,environment),'detail',request.propertyId] as const,
  blocked: ['admin_accommodation_properties','production','blocked'] as const,
};
