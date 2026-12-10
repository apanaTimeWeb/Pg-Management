'use client';

import { Building2, Users, Search, Filter } from 'lucide-react';
import type { OwnerDocumentsTab } from '../owner_documents_directory_types/OwnerDocumentsDirectoryTypes';

/** Tabs share the original search term; the extra Filter button remains inert. */
export function OwnerDocumentsDirectoryFilters({ activeTab, setActiveTab, searchTerm, setSearchTerm }: { activeTab: OwnerDocumentsTab; setActiveTab: (tab: OwnerDocumentsTab) => void; searchTerm: string; setSearchTerm: (value: string) => void }) {
  return (
    <div className="bg-card p-2 rounded-2xl shadow-sm border border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex w-full md:w-auto bg-[var(--bg-overlay)] p-1 rounded-xl">
          <button 
            data-testid="owner_documents_directory-filters-property" onClick={() => setActiveTab('property')}
            className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'property' ? 'bg-card text-blue-600 shadow-sm' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <Building2 className="w-4 h-4" /> Property Documents
          </button>
          <button 
            data-testid="owner_documents_directory-filters-student" onClick={() => setActiveTab('student')}
            className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'student' ? 'bg-card text-purple-600 shadow-sm' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <Users className="w-4 h-4" /> Student Documents
          </button>
        </div>

        <div className="flex w-full md:w-auto items-center gap-3 px-2">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input data-testid="owner_documents_directory-filters-search" 
              type="text" 
              placeholder="Search documents..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-border rounded-xl text-sm focus:outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] bg-page"
            />
          </div>
          <button data-testid="owner_documents_directory-filters-advanced" className="p-2 border border-border rounded-xl hover:bg-page text-[var(--text-disabled)] transition-colors tooltip-trigger" title="Filter">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>
  );
}
