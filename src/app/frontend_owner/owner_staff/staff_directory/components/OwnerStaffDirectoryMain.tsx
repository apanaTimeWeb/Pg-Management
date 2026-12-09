'use client';

import { useState } from 'react';
import { Search, Plus, UserCog } from 'lucide-react';
import { OwnerStaffDirectorySampleModal } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectorySampleModal';
import { OwnerStaffDirectorySampleTable } from '@/app/frontend_owner/owner_staff/staff_directory/components/OwnerStaffDirectorySampleTable';
import { createOwnerStaffDirectorySampleRows, createOwnerStaffDirectorySampleRow } from '@/app/frontend_owner/owner_staff/staff_directory/mocks/fixtures/owner_staff_directory.fixtures';
import type { OwnerStaffDirectorySampleView } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';

export default function OwnerStaffDirectoryMain({ view }: { view: OwnerStaffDirectorySampleView }) {
  const [staffList, setStaffList] = useState(createOwnerStaffDirectorySampleRows);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredStaff = staffList.filter(staff => {
    if (view === 'managers' && staff.role !== 'Property Manager') return false;
    if (view === 'cooks' && !staff.role.includes('Cook')) return false;
    if (searchTerm && !staff.name.toLowerCase().includes(searchTerm.toLowerCase()) && !staff.id.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2"><UserCog className="w-6 h-6 text-text-primary"/> Staff: {{ all: 'All Staff', managers: 'Managers', cooks: 'Cooks' }[view]}</h1>
          <p className="text-secondary text-sm mt-1">Browse synthetic sample employee records. Sample additions do not create accounts.</p>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" aria-haspopup="dialog" aria-expanded={isModalOpen} onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-primary-subtle border border-primary hover:bg-overlay text-text-primary px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm motion-safe:transition-colors">
            <Plus className="w-4 h-4" /> Add {view === 'all' ? 'Employee' : view === 'managers' ? 'Manager' : 'Cook'}
          </button>
        </div>
      </div>

      {isModalOpen && <OwnerStaffDirectorySampleModal view={view} onClose={() => setIsModalOpen(false)} onSave={() => { 
                setStaffList(previous => [createOwnerStaffDirectorySampleRow(previous, view), ...previous]);
                setIsModalOpen(false); 
              }} />}

      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
            <input 
              type="text" 
              aria-label="Search sample staff" placeholder="Search staff..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-xl text-sm focus-visible:outline-2 focus-visible:outline-border-focus focus:border-border-focus text-text-primary motion-safe:transition-colors"
            />
          </div>
        </div>

        <OwnerStaffDirectorySampleTable filteredStaff={filteredStaff} />
      </div>
    </div>
  );
}
