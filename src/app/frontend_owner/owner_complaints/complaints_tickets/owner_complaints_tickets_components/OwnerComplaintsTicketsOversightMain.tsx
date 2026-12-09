'use client';

import { MessageSquare, RefreshCw } from 'lucide-react';
import { useOwnerComplaintsTicketsOversight } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_hooks/useOwnerComplaintsTicketsOversight';
import { OwnerComplaintsTicketsOversightStatistics } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsOversightStatistics';
import { OwnerComplaintsTicketsOversightCharts } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsOversightCharts';
import { OwnerComplaintsTicketsOversightFilters } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsOversightFilters';
import { OwnerComplaintsTicketsOversightTable } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsOversightTable';
import { OwnerComplaintsTicketsOversightDetailModal } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsOversightDetailModal';

export function OwnerComplaintsTicketsOversightMain() {
  const { filtered, filterStatus, setFilterStatus, filterPriority, setFilterPriority, loading,
    selectedComplaint, setSelectedComplaint, load, updateStatus, getStudentName, metrics, categoryData } = useOwnerComplaintsTicketsOversight();

  if (loading) return <div className="flex items-center justify-center min-h-[400px]"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold text-primary flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[#2D7D9A]" />
            Complaint Oversight
          </h1>
          <p className="text-sm text-secondary mt-1">Monitor, assign and resolve all tenant complaints.</p>
        </div>
        <button onClick={load} className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-md text-sm font-medium text-primary hover:border-primary transition-colors">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>
      <OwnerComplaintsTicketsOversightStatistics {...metrics} />
      <OwnerComplaintsTicketsOversightCharts {...metrics} categoryData={categoryData} />
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <OwnerComplaintsTicketsOversightFilters count={filtered.length} filterStatus={filterStatus} setFilterStatus={setFilterStatus}
          filterPriority={filterPriority} setFilterPriority={setFilterPriority} />
        <OwnerComplaintsTicketsOversightTable filtered={filtered} getStudentName={getStudentName} setSelectedComplaint={setSelectedComplaint} updateStatus={updateStatus} />
      </div>
      {selectedComplaint && <OwnerComplaintsTicketsOversightDetailModal selectedComplaint={selectedComplaint} getStudentName={getStudentName}
        onClose={() => setSelectedComplaint(null)} updateStatus={updateStatus} />}
    </div>
  );
}
