'use client';

import { useState } from 'react';
import { MOCK_ACTIVITIES } from '../owner_audit_logs_constants/OwnerAuditLogsConstants';

/** Retain original case-insensitive name/action/record search and exact module selection. */
export function useOwnerAuditLogs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterModule, setFilterModule] = useState('All');

  const filteredActivities = MOCK_ACTIVITIES.filter(activity => {
    const matchesSearch = activity.who.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          activity.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          activity.record.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesModule = filterModule === 'All' || activity.module === filterModule;
    return matchesSearch && matchesModule;
  });
  return { searchTerm, setSearchTerm, filterModule, setFilterModule, filteredActivities };
}
