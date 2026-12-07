// @ts-nocheck
// DATA FLOW: Mock data → useState → filter/paginate → UI
'use client';

import { useState, useEffect } from 'react';
import { MOCK_AUDIT_LOGS } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/mocks/superadmin_audit_logs_mock_audit_logs';
import type { SuperAdminAuditLog } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/types/SuperAdminAuditLogs.types';

export function SuperadminUseSuperAdminAuditLogsData() {
  const [logs] = useState<SuperAdminAuditLog[]>(MOCK_AUDIT_LOGS as SuperAdminAuditLog[]);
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
      if (!actionText.includes(roleFilter.toLowerCase())) return false;
    }

    if (search) {
      const q = search.toLowerCase();
      const actionText = l.action ? l.action.toLowerCase() : '';
      const detailsText = l.details ? l.details.toLowerCase() : (l.entity ? l.entity.toLowerCase() : '');
      return actionText.includes(q) || detailsText.includes(q);
    }
    return true;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return {
    loading,
    search,
    setSearch,
    roleFilter,
    setRoleFilter,
    currentPage,
    setCurrentPage,
    totalPages,
    paginatedData,
    filters: ['All', 'Auth', 'Settings', 'Owners'],
  };
}
