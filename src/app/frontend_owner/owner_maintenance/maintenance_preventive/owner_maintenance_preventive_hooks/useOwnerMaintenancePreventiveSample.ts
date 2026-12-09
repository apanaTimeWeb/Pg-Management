'use client';

import { useState } from 'react';
import { createOwnerMaintenancePreventiveSamples } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_mocks/fixtures/OwnerMaintenancePreventiveSamples';

export function useOwnerMaintenancePreventiveSample() {
  const [tickets, setTickets] = useState(createOwnerMaintenancePreventiveSamples);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTickets = tickets.filter(tkt => {
    if (searchTerm && !tkt.title.toLowerCase().includes(searchTerm.toLowerCase()) && !tkt.id.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const submitTask = () => {
    setTickets([{
      id: `TKT-${900 + tickets.length + 1}`, title: 'New Task', category: 'General Maintenance', room: '-', reportedBy: 'System', date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), status: 'Pending', priority: 'Low'
    }, ...tickets]);
    setIsModalOpen(false);
  };

  return { searchTerm, setSearchTerm, isModalOpen, setIsModalOpen, filteredTickets, submitTask };
}
