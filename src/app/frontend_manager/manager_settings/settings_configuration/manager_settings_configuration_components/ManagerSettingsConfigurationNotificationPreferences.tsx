'use client';
import React from 'react';
import { Bell, ShieldCheck } from 'lucide-react';
import type { ManagerSettingsConfigurationNotifications } from '@/app/frontend_manager/manager_settings/settings_configuration/manager_settings_configuration_types/ManagerSettingsConfigurationTypes';

interface Props { notifications: ManagerSettingsConfigurationNotifications; setNotifications: (value: ManagerSettingsConfigurationNotifications) => void; }
export default function ManagerSettingsConfigurationNotificationPreferences({ notifications, setNotifications }: Props) {
  return (
      <div className="bg-card border border-border rounded-lg p-5">
        <h2 className="text-lg font-black text-primary mb-4 flex items-center gap-2 border-b border-border pb-2">
          <Bell className="w-5 h-5 text-info" /> Notification Preferences
        </h2>
        <div className="space-y-4 max-w-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-danger" />
              <span className="text-sm font-bold text-primary">SOS Alerts (SMS & App)</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input aria-label="SOS Alerts (SMS & App)" type="checkbox" className="sr-only peer" checked={notifications.sos} onChange={(e) => setNotifications({...notifications, sos: e.target.checked})} />
              <div className="w-11 h-6 bg-input border-border border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-success"></div>
            </label>
          </div>
          <div className="flex items-center justify-between pt-2">
            <span className="text-sm font-bold text-primary">New Complaints</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input aria-label="New Complaints" type="checkbox" className="sr-only peer" checked={notifications.complaints} onChange={(e) => setNotifications({...notifications, complaints: e.target.checked})} />
              <div className="w-11 h-6 bg-input border-border border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-success"></div>
            </label>
          </div>
          <div className="flex items-center justify-between pt-2">
            <span className="text-sm font-bold text-primary">Rent Payment Received</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input aria-label="Rent Payment Received" type="checkbox" className="sr-only peer" checked={notifications.rent} onChange={(e) => setNotifications({...notifications, rent: e.target.checked})} />
              <div className="w-11 h-6 bg-input border-border border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-success"></div>
            </label>
          </div>
        </div>
      </div>
  );
}
