'use client';

import { Search, Filter, Calendar } from 'lucide-react';
import type { OwnerAuditFiltersProps } from '../owner_audit_logs_types/OwnerAuditLogsTypes';
import { AUDIT_MODULE_OPTIONS } from '../owner_audit_logs_constants/OwnerAuditLogsConstants';

/** Existing search/module controls and unwired date range button. */
export function OwnerAuditLogsFilters({ searchTerm, setSearchTerm, filterModule, setFilterModule }: OwnerAuditFiltersProps) {
  return (
      <div className="bg-card p-4 rounded-2xl shadow-sm border border-border/50 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input data-testid="owner_audit_logs-filters-search"
            type="text"
            placeholder="Search by name, action, or record..."
            className="block w-full pl-10 pr-3 py-2.5 border border-border rounded-xl leading-5 bg-page text-primary placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F5A623]/20 focus:border-[#F5A623] sm:text-sm transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <select data-testid="owner_audit_logs-filters-module" 
              className="pl-9 pr-8 py-2.5 border border-border rounded-xl bg-page text-secondary text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#F5A623]/20 focus:border-[#F5A623] cursor-pointer appearance-none transition-all"
              value={filterModule}
              onChange={(e) => setFilterModule(e.target.value)}
            >
              {AUDIT_MODULE_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
          <button data-testid="owner_audit_logs-filters-date-range" className="flex items-center gap-2 bg-page border border-border hover:bg-[var(--bg-overlay)] text-secondary px-4 py-2.5 rounded-xl text-sm font-bold transition-colors">
            <Calendar className="w-4 h-4" /> Date Range
          </button>
        </div>
      </div>
  );
}
