// DATA FLOW: Mock data → useState → filter/paginate → UI
'use client';

import { useState, useEffect } from 'react';
import { MOCK_AUDIT_LOGS } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/mocks/superadmin_audit_logs_mock_audit_logs';
import type { SuperAdminAuditLog } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/types/superadmin_audit_logs.types';

export function useSuperadminAuditLogsData() {
  const [logs] = useState<SuperAdminAuditLog[]>(MOCK_AUDIT_LOGS);
  const [loading] = useState(false);

  // Filters
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Reset page when filter or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [roleFilter, search]);

  const filtered = logs.filter(l => {
    if (roleFilter !== 'All') {
      const actionText = l.action ? l.action.toLowerCase() : '';
      // These categories describe the existing fixture action names, not actor roles.
      const matchesCategory = roleFilter === 'Auth' ? actionText.includes('auth') || actionText === 'admin_login'
        : roleFilter === 'Owners' ? actionText.startsWith('owner_')
        : actionText.includes(roleFilter.toLowerCase());
      if (!matchesCategory) return false;
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const actionText = l.action ? l.action.toLowerCase() : '';
      const detailsText = l.details ? l.details.toLowerCase() : (l.entity ? l.entity.toLowerCase() : '');
      return actionText.includes(q) || detailsText.includes(q);
    }
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const visiblePage = Math.max(1, Math.min(currentPage, totalPages));
  const paginatedData = filtered.slice((visiblePage - 1) * itemsPerPage, visiblePage * itemsPerPage);

  return {
    loading,
    search,
    setSearch,
    roleFilter,
    setRoleFilter,
    currentPage: visiblePage,
    setCurrentPage,
    totalPages,
    paginatedData,
    filters: ['All', 'Auth', 'Settings', 'Owners'],
  };
}
