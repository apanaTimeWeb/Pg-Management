import type { Property } from '@/app/frontend_owner/owner_lib/owner_api/OwnerProperties';

export interface OwnerPropertyContextType {
  selectedPropertyId: string | 'all';
  setSelectedPropertyId: (id: string | 'all') => void;
  properties: Property[];
  loading: boolean;
  refreshProperties: () => void;
}
