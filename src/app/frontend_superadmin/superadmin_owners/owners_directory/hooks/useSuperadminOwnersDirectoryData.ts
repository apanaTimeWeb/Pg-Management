// @ts-nocheck
// DATA FLOW: Mock data → useState → filter/search/paginate → UI
'use client';

import { useState, useEffect } from 'react';
import { MOCK_OWNERS } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/mocks/superadmin_owners_directory_mock_owners';
import { ITEMS_PER_PAGE } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/utils/SuperadminOwnersDirectory.constants';
import type { OwnerDirectoryItem, OwnerStatus } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/types/SuperadminOwnersDirectory.types';

export function useSuperadminOwnersDirectoryData() {
  const [owners] = useState<OwnerDirectoryItem[]>(MOCK_OWNERS as unknown as OwnerDirectoryItem[]);
  const [loading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<OwnerStatus>('All');
  const [currentPage, setCurrentPage] = useState(1);

  // Reset page when filter or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, search]);

  const filtered = owners.filter(o => {
    if (statusFilter !== 'All' && o.status !== statusFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        o.name.toLowerCase().includes(q) ||
        o.businessName.toLowerCase().includes(q) ||
        o.email.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedData = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return {
    owners: paginatedData,
    loading,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    currentPage,
    totalPages,
    setCurrentPage,
    refetch: () => {},
  };
}
