'use client';

import React, { useState, useEffect, useRef, useId } from 'react';
import type { SuperadminProfileAccountHostInput } from '@/app/frontend_superadmin/superadmin_profile/profile_account/contracts/host-stubs';
import { User, Mail, Phone, Shield, Key, Smartphone, Clock, Monitor, Bell, Lock, AlertTriangle, CheckCircle, Save, LogOut } from 'lucide-react';

import { SuperadminProfileAccountPersonalPanel } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountPersonalPanel';
import { SuperadminProfileAccountSecurityPanel } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountSecurityPanel';
import { SuperadminProfileAccountSessionsPanel } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountSessionsPanel';
import { SuperadminProfileAccountNotificationsPanel } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountNotificationsPanel';

export function SuperadminProfileAccountHost({ session, tab: tabQuery }: SuperadminProfileAccountHostInput) {
  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User, color: 'text-info' },
    { id: 'security', label: 'Security & 2FA', icon: Shield, color: 'text-success' },
    { id: 'sessions', label: 'Sessions & History', icon: Clock, color: 'text-warning' },
    { id: 'notifications', label: 'Notifications', icon: Bell, color: 'text-purple' },
  ];
  const resolvedTab = tabs.find(tab => tab.id === tabQuery)?.id ?? 'personal';
  const [activeTab, setActiveTab] = useState(resolvedTab);
  const [dirty,setDirty]=useState(false);
  const [pendingTab,setPendingTab]=useState<string|null>(null);
  const keepEditingRef=useRef<HTMLButtonElement>(null);
  const confirmationId=useId();
  const priorFocus=useRef<HTMLElement|null>(null);
  const requestTab=(tab:string)=>{
    if(tab===activeTab)return;
    if(!dirty){setActiveTab(tab);return;}
    priorFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
    setPendingTab(tab);
  };
  const keepEditing=()=>{setPendingTab(null);if(priorFocus.current?.isConnected)priorFocus.current.focus();};
  useEffect(()=>{if(pendingTab)keepEditingRef.current?.focus();},[pendingTab]);

  useEffect(() => {
    setActiveTab(resolvedTab);
    setDirty(false);
    setPendingTab(null);
  }, [resolvedTab, tabQuery]);



  return (
    <div className="w-full min-w-0 h-full space-y-6">
      
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Account preview only. Profile changes, password changes, session revocation and notification persistence are unavailable pending verified services.</p>
      {/* 1. Profile Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-4 sm:p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <Shield className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-wrap items-center gap-6">
          <div className="w-24 h-24 bg-primary-subtle text-text-primary rounded-full flex items-center justify-center text-4xl font-black shadow-xl border-4 border-border">
            {session?.name?.charAt(0).toUpperCase() || '?'}
          </div>
          <div className="min-w-0 max-w-full">
            <h1 className="text-2xl sm:text-3xl font-black mb-1 break-words">{session?.name || 'Identity unavailable'}</h1>
            <p className="text-text-secondary font-medium mb-3 flex flex-wrap items-center gap-2 break-all">
              <Mail className="w-4 h-4" /> {session?.email || 'Email unavailable'}
            </p>
            <div className="inline-flex items-center gap-2 bg-page px-4 py-1.5 rounded-xl text-xs font-bold backdrop-blur-md shadow-sm border border-border uppercase tracking-widest">
              Superadmin workspace preview
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col space-y-6">
        
        {/* Top Navigation Tabs */}
        <div className="bg-card border border-border rounded-3xl p-2 shadow-sm flex items-center overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => requestTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold motion-safe:transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-primary-subtle text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:bg-page hover:text-text-primary'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === tab.id ? 'bg-primary-subtle' : 'bg-transparent'}`}>
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-text-primary' : tab.color}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>

        {pendingTab && <div role="group" aria-labelledby={confirmationId} className="rounded-lg border border-border bg-card p-4">
          <p role="alert" id={confirmationId} className="font-semibold">Discard unsaved profile changes before switching views?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button ref={keepEditingRef} type="button" onClick={keepEditing} className="min-h-[44px] rounded-lg border border-border px-4 focus-visible:ring-2 focus-visible:ring-border-focus">Keep editing</button>
            <button type="button" onClick={()=>{setActiveTab(pendingTab);setPendingTab(null);setDirty(false);}} className="min-h-[44px] rounded-lg border border-danger bg-danger-bg px-4 focus-visible:ring-2 focus-visible:ring-border-focus">Discard changes</button>
          </div>
        </div>}
        {/* Tab Content Area */}
        <div className="w-full space-y-6">
          
          {/* PERSONAL INFO TAB */}
{activeTab === 'personal' && <SuperadminProfileAccountPersonalPanel key={JSON.stringify([session?.name, session?.email])} session={session} onDirtyChange={setDirty}/>}

          {/* SECURITY & 2FA TAB */}
{activeTab === 'security' && <SuperadminProfileAccountSecurityPanel/>}

          {/* SESSIONS & HISTORY TAB */}
{activeTab === 'sessions' && <SuperadminProfileAccountSessionsPanel/>}

          {/* NOTIFICATIONS TAB */}
{activeTab === 'notifications' && <SuperadminProfileAccountNotificationsPanel onDirtyChange={setDirty}/>}

        </div>
      </div>
    </div>
  );
}
