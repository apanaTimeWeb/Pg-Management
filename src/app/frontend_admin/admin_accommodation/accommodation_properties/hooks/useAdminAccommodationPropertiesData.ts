'use client';
import { skipToken, useQuery } from '@tanstack/react-query';
import { ADMIN_ACCOMMODATION_PROPERTIES_QUERY_KEYS } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/api/admin_accommodation_properties.query_keys';
import type { AdminAccommodationPropertiesRequest, AdminAccommodationPropertiesSnapshot } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/types/admin_accommodation_properties.types';

/** No production query or returned cached data; even manually seeded cache cannot become visible. */
export function useAdminAccommodationPropertiesData(request: AdminAccommodationPropertiesRequest | null) {
  useQuery<AdminAccommodationPropertiesSnapshot>({
    queryKey: request ? ADMIN_ACCOMMODATION_PROPERTIES_QUERY_KEYS.request(request,'production') : ADMIN_ACCOMMODATION_PROPERTIES_QUERY_KEYS.blocked,
    queryFn: skipToken, enabled:false, retry:false,
  });
  return { status:'blocked', reason:'CONTRACT_MISSING', data:undefined, isPending:false, canMutate:false } as const;
}
