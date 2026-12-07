'use client';
import { Users, Download } from 'lucide-react';
import {useSuperadminUsersDirectorySelection} from '@/app/frontend_superadmin/superadmin_users/users_directory/hooks/useSuperadminUsersDirectorySelection';
import {SuperadminUsersDirectoryTable} from '@/app/frontend_superadmin/superadmin_users/users_directory/components/SuperadminUsersDirectoryTable';
import {SuperadminUsersDirectoryDetail} from '@/app/frontend_superadmin/superadmin_users/users_directory/components/SuperadminUsersDirectoryDetail';
import type { SuperadminUsersDirectoryHostInput } from '@/app/frontend_superadmin/superadmin_users/users_directory/contracts/host-stubs';
export function SuperadminUsersDirectoryMain({ tab }: SuperadminUsersDirectoryHostInput = {}){const {view,selected,select,records,search,setSearch}=useSuperadminUsersDirectorySelection(tab);
  return (
    <div className="w-full h-full space-y-6 pb-20">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-theme-primary to-theme-primary-hover text-white rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700">
          <Users className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
              <Users className="w-8 h-8" /> User Management
            </h1>
            <p className="text-white/80 font-medium max-w-xl">
              Centralized hub for monitoring and managing all platform users including Students, Managers, and Cooks.
            </p>
          </div>
          <div className="flex gap-3">
            <button disabled title="Unavailable: verified export service required" className="bg-white/20 backdrop-blur text-white border border-white/30 px-6 py-3 rounded-xl font-bold shadow-md hover:bg-white/30 transition-colors flex items-center gap-2 whitespace-nowrap">
              <Download className="w-5 h-5" /> Export Data
            </button>
          </div>
        </div>
      </div>

{selected ? <SuperadminUsersDirectoryDetail selectedUser={selected} onBack={()=>select(null)}/> : <SuperadminUsersDirectoryTable activeTab={view} filteredUsers={records} onSelect={select} search={search} onSearch={setSearch}/>}
    </div>
  );
}
