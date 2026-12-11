// @ts-nocheck
'use client';
import React from 'react';
import { User, Shield, Activity, Bell } from 'lucide-react';
import type { ManagerProfileAccountTab } from '@/app/frontend_manager/manager_profile/profile_account/manager_profile_account_types/ManagerProfileAccountTypes';

interface Props { activeTab: ManagerProfileAccountTab; setActiveTab: (value: ManagerProfileAccountTab) => void; }
export default function ManagerProfileAccountNavigation({ activeTab, setActiveTab }: Props) {
  return (
        <div className="lg:col-span-1 space-y-2">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'profile' ? 'bg-indigo-600 text-white shadow-md' : 'bg-card text-secondary hover:bg-page border border-border/50'}`}
          >
            <User className="w-5 h-5" />
            Personal Information
          </button>
          
          <button 
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'security' ? 'bg-indigo-600 text-white shadow-md' : 'bg-card text-secondary hover:bg-page border border-border/50'}`}
          >
            <Shield className="w-5 h-5" />
            Security & Password
          </button>

          <button 
            onClick={() => setActiveTab('sessions')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'sessions' ? 'bg-indigo-600 text-white shadow-md' : 'bg-card text-secondary hover:bg-page border border-border/50'}`}
          >
            <Activity className="w-5 h-5" />
            Active Sessions & History
          </button>

          <button 
            onClick={() => setActiveTab('notifications')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'notifications' ? 'bg-indigo-600 text-white shadow-md' : 'bg-card text-secondary hover:bg-page border border-border/50'}`}
          >
            <Bell className="w-5 h-5" />
            Notification Preferences
          </button>
        </div>
  );
}
