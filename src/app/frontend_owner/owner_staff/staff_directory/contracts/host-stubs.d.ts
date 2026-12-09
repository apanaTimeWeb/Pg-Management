/** Explicit expected host shapes; type-only, no ambient module shadowing or fake runtime. */
import type { ComponentType, Dispatch, SetStateAction } from 'react';
import type { OwnerStaffDirectoryTeamPort } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';
import type { OwnerStaffDirectoryPropertyOption } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory_create.types';

export interface OwnerStaffDirectoryHostContracts {
  team: OwnerStaffDirectoryTeamPort;
  propertyContext: () => {
    properties: OwnerStaffDirectoryPropertyOption[];
    selectedPropertyId: string;
    setSelectedPropertyId: (id: string) => void;
  };
  pagination: ComponentType<{ currentPage: number; totalPages: number; onPageChange: (page: number) => void }>;
  tableSync: () => {
    page: number;
    setPage: Dispatch<SetStateAction<number>>;
    search: string;
    setSearch: Dispatch<SetStateAction<string>>;
    debouncedSearch: string;
  };
}
// The actual production bridge must import the real host implementation. This contract cannot
// supply runtime authorization or qualify a copied ZIP as independently executable.
// No ambient declarations for existing host paths: they could mask host drift application-wide.
