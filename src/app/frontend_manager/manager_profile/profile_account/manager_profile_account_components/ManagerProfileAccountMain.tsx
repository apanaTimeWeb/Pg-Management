// @ts-nocheck
'use client';

import React, { useState } from 'react';
import type { ManagerProfileAccountTab } from '@/app/frontend_manager/manager_profile/profile_account/manager_profile_account_types/ManagerProfileAccountTypes';
import ManagerProfileAccountHeader from '@/app/frontend_manager/manager_profile/profile_account/manager_profile_account_components/ManagerProfileAccountHeader';
import ManagerProfileAccountNavigation from '@/app/frontend_manager/manager_profile/profile_account/manager_profile_account_components/ManagerProfileAccountNavigation';
import ManagerProfileAccountPersonalInformation from '@/app/frontend_manager/manager_profile/profile_account/manager_profile_account_components/ManagerProfileAccountPersonalInformation';
import ManagerProfileAccountSecurity from '@/app/frontend_manager/manager_profile/profile_account/manager_profile_account_components/ManagerProfileAccountSecurity';
import ManagerProfileAccountSessions from '@/app/frontend_manager/manager_profile/profile_account/manager_profile_account_components/ManagerProfileAccountSessions';
import ManagerProfileAccountNotificationPreferences from '@/app/frontend_manager/manager_profile/profile_account/manager_profile_account_components/ManagerProfileAccountNotificationPreferences';

export default function ManagerProfileAccountMain() {
  const [activeTab, setActiveTab] = useState<ManagerProfileAccountTab>('profile');

  // Dummy state for notifications
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);
  const [pushNotifs, setPushNotifs] = useState(true);

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full">
      
      {/* Header */}
<ManagerProfileAccountHeader />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar Navigation */}
<ManagerProfileAccountNavigation {...{ activeTab, setActiveTab }} />

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="bg-card border border-border/60 rounded-2xl shadow-sm p-6 md:p-8">
            
            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
<ManagerProfileAccountPersonalInformation />
            )}

            {/* SECURITY TAB */}
            {activeTab === 'security' && (
<ManagerProfileAccountSecurity />
            )}

            {/* SESSIONS TAB */}
            {activeTab === 'sessions' && (
<ManagerProfileAccountSessions />
            )}

            {/* NOTIFICATIONS TAB */}
            {activeTab === 'notifications' && (
<ManagerProfileAccountNotificationPreferences {...{ emailNotifs, setEmailNotifs, smsNotifs, setSmsNotifs, pushNotifs, setPushNotifs }} />
            )}

          </div>
        </div>
      </div>
      
    </div>
  );
}
