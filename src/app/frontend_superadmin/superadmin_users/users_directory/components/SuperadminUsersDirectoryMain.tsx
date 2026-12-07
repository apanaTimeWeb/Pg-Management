'use client';
import { Users, Download } from 'lucide-react';
import {useSuperadminUsersDirectorySelection} from '@/app/frontend_superadmin/superadmin_users/users_directory/hooks/useSuperadminUsersDirectorySelection';
import {SuperadminUsersDirectoryTable} from '@/app/frontend_superadmin/superadmin_users/users_directory/components/SuperadminUsersDirectoryTable';
import {SuperadminUsersDirectoryDetail} from '@/app/frontend_superadmin/superadmin_users/users_directory/components/SuperadminUsersDirectoryDetail';
import type { SuperadminUsersDirectoryHostInput } from '@/app/frontend_superadmin/superadmin_users/users_directory/contracts/host-stubs';
export function SuperadminUsersDirectoryMain({ tab, records: suppliedRecords }: SuperadminUsersDirectoryHostInput = {}){const {view,selected,select,records,search,setSearch}=useSuperadminUsersDirectorySelection(tab, suppliedRecords);
  return (
    <div className="w-full h-full space-y-6 pb-20">
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">User directory preview only. Records are samples or supplied display data, not authenticated user records. No account actions are connected.</p>
      
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <Users className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
              <Users className="w-8 h-8" /> User Management
            </h1>
            <p className="text-text-secondary font-medium max-w-xl">
              Centralized hub for monitoring and managing all platform users including Students, Managers, and Cooks.
            </p>
          </div>
          <div className="flex gap-3">
            <button type="button" disabled title="Unavailable: verified export service required" className="bg-page backdrop-blur text-text-primary border border-border px-6 py-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
              <Download className="w-5 h-5" /> Export Data
            </button>
          </div>
        </div>
      </div>

{selected ? <SuperadminUsersDirectoryDetail selectedUser={selected} onBack={()=>select(null)}/> : <SuperadminUsersDirectoryTable activeTab={view} filteredUsers={records} onSelect={select} search={search} onSearch={setSearch}/>}
    </div>
  );
}
