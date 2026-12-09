// @ts-nocheck
'use client';

import React from 'react';
import { AppWindow, Mail, Smartphone, MessageCircle, Bell } from 'lucide-react';

export default function OwnerNotificationsPreferencesMain() {
  return (
        <div className="bg-card rounded-2xl shadow-sm border border-border/50 p-6 md:p-8">
          <div className="max-w-3xl">
            <h2 className="text-xl font-bold text-primary mb-2">Notification Channels</h2>
            <p className="text-[var(--text-disabled)] text-sm mb-8">Configure how and where you want to receive alerts for different types of events.</p>

            <div className="space-y-6">
              {[
                { name: 'In-App Notifications', icon: AppWindow, color: 'text-blue-500', desc: 'Receive alerts directly inside the Owner Dashboard.', status: true, locked: true },
                { name: 'Email Alerts', icon: Mail, color: 'text-purple-500', desc: 'Get daily summaries and critical alerts via email.', status: true },
                { name: 'SMS Messages', icon: Smartphone, color: 'text-orange-500', desc: 'Instant text messages for highly critical alerts like Overdue Rent.', status: false },
                { name: 'WhatsApp Notifications', icon: MessageCircle, color: 'text-green-500', desc: 'Automated WhatsApp messages directly to your phone.', status: true },
                { name: 'Push Notifications', icon: Bell, color: 'text-red-500', desc: 'Browser and mobile app push notifications.', status: false },
              ].map((channel, idx) => (
                <div key={idx} className="flex items-center justify-between p-5 border border-border/50 rounded-2xl hover:border-border transition-colors bg-page/30">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-card shadow-sm border border-border/50 ${channel.color}`}>
                      <channel.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">{channel.name}</h3>
                      <p className="text-xs text-[var(--text-disabled)] mt-0.5">{channel.desc}</p>
                    </div>
                  </div>
                  
                  <div>
                    {channel.locked ? (
                      <span className="px-3 py-1 bg-gray-200 text-secondary text-xs font-bold rounded-full">Always On</span>
                    ) : (
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked={channel.status} />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#F5A623]"></div>
                      </label>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border/50 flex justify-end">
              <button onClick={() => alert('Preferences saved!')} className="bg-[#F5A623] hover:bg-[#e09612] text-white px-6 py-2.5 rounded-xl font-bold shadow-sm transition-colors">
                Save Channel Preferences
              </button>
            </div>
          </div>
        </div>
  );
}
