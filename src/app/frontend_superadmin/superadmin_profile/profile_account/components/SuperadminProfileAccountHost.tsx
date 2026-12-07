// @ts-nocheck
'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import type { SuperadminProfileIdentity } from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/SuperadminProfileIdentity';
import { User, Mail, Phone, Shield, Key, Smartphone, Clock, Monitor, Bell, Lock, AlertTriangle, CheckCircle, Save, LogOut } from 'lucide-react';

import { SuperadminProfileAccountPersonalPanel } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountPersonalPanel';
import { SuperadminProfileAccountSecurityPanel } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountSecurityPanel';
import { SuperadminProfileAccountSessionsPanel } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountSessionsPanel';
import { SuperadminProfileAccountNotificationsPanel } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountNotificationsPanel';

export function SuperadminProfileAccountHost({session}:{session:SuperadminProfileIdentity}) {
  const searchParams = useSearchParams();
  const tabQuery = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(tabQuery || 'personal');

  useEffect(() => {
    if (tabQuery) setActiveTab(tabQuery);
  }, [tabQuery]);

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User, color: 'text-info' },
    { id: 'security', label: 'Security & 2FA', icon: Shield, color: 'text-success' },
    { id: 'sessions', label: 'Sessions & History', icon: Clock, color: 'text-warning' },
    { id: 'notifications', label: 'Notifications', icon: Bell, color: 'text-purple' },
  ];

  return (
    <div className="w-full h-full space-y-6">
      
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Account preview only. Profile changes, password changes, session revocation and notification persistence are unavailable pending verified services.</p>
      {/* 1. Profile Header Banner */}
      <div className="bg-gradient-to-r from-theme-primary to-theme-primary-hover text-white rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700">
          <Shield className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex items-center gap-6">
          <div className="w-24 h-24 bg-white text-theme-primary rounded-full flex items-center justify-center text-4xl font-black shadow-xl border-4 border-white/20">
            {session?.name?.charAt(0).toUpperCase() || 'S'}
          </div>
          <div>
            <h1 className="text-3xl font-black mb-1">{session?.name || 'Super Admin'}</h1>
            <p className="text-white/80 font-medium mb-3 flex items-center gap-2">
              <Mail className="w-4 h-4" /> {session?.email || 'Email unavailable'}
            </p>
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-xl text-xs font-bold backdrop-blur-md shadow-sm border border-white/20 uppercase tracking-widest">
              Role: System Administrator
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col space-y-6">
        
        {/* Top Navigation Tabs */}
        <div className="bg-card border border-border/50 rounded-3xl p-2 shadow-sm flex items-center overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-primary-subtle text-theme-primary shadow-sm' 
                  : 'text-secondary hover:bg-bg-page hover:text-primary'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === tab.id ? 'bg-primary-subtle' : 'bg-transparent'}`}>
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-theme-primary' : tab.color}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Area */}
        <div className="w-full space-y-6">
          
          {/* PERSONAL INFO TAB */}
{activeTab === 'personal' && <SuperadminProfileAccountPersonalPanel key={JSON.stringify([session?.name, session?.email])} session={session}/>}

          {/* SECURITY & 2FA TAB */}
{activeTab === 'security' && <SuperadminProfileAccountSecurityPanel/>}

          {/* SESSIONS & HISTORY TAB */}
{activeTab === 'sessions' && <SuperadminProfileAccountSessionsPanel/>}

          {/* NOTIFICATIONS TAB */}
{activeTab === 'notifications' && <SuperadminProfileAccountNotificationsPanel/>}

        </div>
      </div>
    </div>
  );
}
