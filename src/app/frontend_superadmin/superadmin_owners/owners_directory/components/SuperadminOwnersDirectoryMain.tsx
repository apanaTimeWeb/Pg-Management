'use client';

import { useState, useEffect } from 'react';
import type { SuperadminOwnersDirectoryHostInput } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/contracts/host-stubs';
import { UserPlus, Shield, Users, Clock } from 'lucide-react';
import type { SuperadminOwnersDirectorySample } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/types/superadmin_owners_directory_preview.types';
import { SuperadminOwnersDirectoryList } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectoryList';
import { SuperadminOwnersDirectorySelected } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectorySelected';
import { SuperadminOwnersDirectoryPendingList } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectoryPendingList';
import { SuperadminOwnersDirectoryCreatePreview } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectoryCreatePreview';
import { SuperadminOwnersDirectoryPermissionsPreview } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectoryPermissionsPreview';

export function SuperadminOwnersDirectoryMain({ tab: tabQuery, onViewChange }: SuperadminOwnersDirectoryHostInput = {}) {
  const tabs = [
    { id: 'all', label: 'All Admins / Owners', icon: Users, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'pending', label: 'Pending Admins', icon: Clock, color: 'text-warning', bg: 'bg-warning-bg' },
    { id: 'create', label: 'Create Admin / Owner', icon: UserPlus, color: 'text-success', bg: 'bg-success-bg' },
    { id: 'permissions', label: 'Admin Permissions', icon: Shield, color: 'text-purple', bg: 'bg-purple-bg' },
  ];
  const resolvedTab = tabs.find(tab => tab.id === tabQuery)?.id ?? 'all';
  const [localActiveTab, setActiveTab] = useState(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab, tabQuery]);
  const [selectedOwner, setSelectedOwner] = useState<SuperadminOwnersDirectorySample | null>(null);
  useEffect(() => { if (activeTab !== 'all') setSelectedOwner(null); }, [activeTab]);
  const [search, setSearch] = useState('');



  const dummyOwners = [
    { id: 'OWN-1042', name: 'Rahul Sharma', pg: 'Sunshine Boys PG', email: 'rahul@sunshine.com', mobile: '+91 9876543210', status: 'Active', plan: 'Professional', lastLogin: '2 hrs ago', created: '01 Jan 2026' },
    { id: 'OWN-1043', name: 'Neha Verma', pg: 'Comfort Girls PG', email: 'neha@comfortpg.com', mobile: '+91 9123456789', status: 'Active', plan: 'Basic', lastLogin: '5 mins ago', created: '15 Feb 2026' },
    { id: 'OWN-1044', name: 'Amit Singh', pg: 'Elite Stay Co-ed', email: 'amit@elitestay.com', mobile: '+91 9988776655', status: 'Suspended', plan: 'Enterprise', lastLogin: '1 week ago', created: '10 Mar 2026' },
  ];

  const dummyPending = [
    { id: 'REQ-5021', name: 'Priya Sharma', pg: 'Green Valley PG', email: 'priya@greenvalley.com', mobile: '+91 9998887776', status: 'Pending', docsVerified: false, contactVerified: true, requestDate: '02 Oct 2026' },
    { id: 'REQ-5022', name: 'Vikas Kumar', pg: 'Student Nest PG', email: 'vikas.k@studentnest.in', mobile: '+91 9112233445', status: 'Pending', docsVerified: true, contactVerified: false, requestDate: '01 Oct 2026' },
  ];

  const createFlowSteps = ['Create Account', 'Assign PG', 'Assign Plan', 'Set Status', 'Send Credentials'];

  const query = search.trim().toLowerCase();
  const visibleOwners = dummyOwners.filter(owner => [owner.id, owner.name, owner.pg, owner.email].some(value => value.toLowerCase().includes(query)));
  return (
    <div className="w-full h-full space-y-6 pb-20">
      
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Demonstration accounts only. Account changes, approvals, invitations, password resets and permission persistence are unavailable until verified services exist.</p>
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <Shield className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
              <Shield className="w-8 h-8" /> Admin / Owner Management
            </h1>
            <p className="text-text-secondary font-medium">
              Control the top-level accounts (PG Owners), configure global permissions, and manage onboarding.
            </p>
          </div>
          <button type="button" onClick={() => onViewChange ? onViewChange('create') : setActiveTab('create')} className="bg-page backdrop-blur text-text-primary border border-border px-6 py-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <UserPlus className="w-5 h-5" /> Add New Admin
          </button>
        </div>
      </div>

      <div className="flex min-h-[700px]">
        
        {/* Tab Content Area */}
        <div className="w-full flex-1 space-y-6">
          
          {/* ALL ADMINS TAB */}
          {activeTab === 'all' && !selectedOwner && <SuperadminOwnersDirectoryList search={search} setSearch={setSearch} visibleOwners={visibleOwners} setSelectedOwner={setSelectedOwner} />}

          {/* SINGLE ADMIN VIEW (from All Admins) */}
          {activeTab === 'all' && selectedOwner && <SuperadminOwnersDirectorySelected selectedOwner={selectedOwner} setSelectedOwner={setSelectedOwner} />}

          {/* PENDING ADMINS TAB */}
          {activeTab === 'pending' && <SuperadminOwnersDirectoryPendingList dummyPending={dummyPending} />}

          {/* CREATE ADMIN / OWNER TAB */}
          {activeTab === 'create' && <SuperadminOwnersDirectoryCreatePreview createFlowSteps={createFlowSteps} />}

          {/* ADMIN PERMISSIONS TAB */}
          {activeTab === 'permissions' && <SuperadminOwnersDirectoryPermissionsPreview />}

        </div>
      </div>
    </div>
  );
}
