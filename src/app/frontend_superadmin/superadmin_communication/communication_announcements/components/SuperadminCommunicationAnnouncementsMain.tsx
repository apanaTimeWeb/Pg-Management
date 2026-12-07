'use client';

import React, { useState, useEffect } from 'react';
import type { SuperadminCommunicationAnnouncementsHostInput } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/contracts/host-stubs';
import { Megaphone, MessageSquare, LayoutTemplate, Send, Users, AlertCircle, Edit, CheckCircle, Mail, Smartphone, Activity, Server } from 'lucide-react';

import { SuperadminCommunicationAnnouncementsAnnouncementsPanel } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/components/SuperadminCommunicationAnnouncementsAnnouncementsPanel';
import { SuperadminCommunicationAnnouncementsTemplatesPanel } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/components/SuperadminCommunicationAnnouncementsTemplatesPanel';
import { SuperadminCommunicationAnnouncementsLogsPanel } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/components/SuperadminCommunicationAnnouncementsLogsPanel';
import { SuperadminCommunicationAnnouncementsProvidersPanel } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/components/SuperadminCommunicationAnnouncementsProvidersPanel';

export function SuperadminCommunicationAnnouncementsMain({ tab: tabQuery, onViewChange }: SuperadminCommunicationAnnouncementsHostInput = {}) {
  const tabs = [
    { id: 'announcements', label: 'Announcements', icon: Megaphone, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'templates', label: 'Notification Templates', icon: LayoutTemplate, color: 'text-purple', bg: 'bg-purple-bg' },
    { id: 'logs', label: 'Delivery Logs', icon: Send, color: 'text-success', bg: 'bg-success-bg' },
    { id: 'providers', label: 'Provider Status', icon: Server, color: 'text-warning', bg: 'bg-warning-bg' },
  ];
  const resolvedTab = tabs.find(tab => tab.id === tabQuery)?.id ?? 'announcements';
  const [localActiveTab, setActiveTab] = useState(resolvedTab);
  const activeTab = onViewChange ? resolvedTab : localActiveTab;

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab]);



  return (
    <div className="w-full h-full space-y-6 pb-20">
      
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <MessageSquare className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-subtle rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black mb-2 flex flex-wrap items-center gap-3 text-text-primary">
              <Megaphone className="w-8 h-8" /> Communication Center
            </h1>
            <p className="text-text-secondary font-medium max-w-xl">
              Broadcast platform-wide announcements, manage templates, and track delivery across Email, SMS, and WhatsApp.
            </p>
          </div>
          <button disabled type="button" title="Unavailable: verified service or workflow required" className="bg-page backdrop-blur text-text-primary border border-border px-6 py-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
            <Megaphone className="w-5 h-5" /> New Announcement
          </button>
        </div>
      </div>

      <div className="flex flex-col space-y-6">
        
        {/* Top Navigation Tabs */}
        <div className="bg-card border border-border rounded-3xl p-2 shadow-sm flex items-center overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button" aria-pressed={activeTab === tab.id}
              onClick={() => onViewChange ? onViewChange(tab.id) : setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold motion-safe:transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-primary-subtle text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:bg-page hover:text-text-primary'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === tab.id ? tab.bg : 'bg-transparent'}`}>
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-text-primary' : tab.color}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Area */}
        <div className="w-full space-y-6">
          
          {/* ANNOUNCEMENTS TAB */}
{activeTab === 'announcements' && <SuperadminCommunicationAnnouncementsAnnouncementsPanel/>}

          {/* TEMPLATES TAB */}
{activeTab === 'templates' && <SuperadminCommunicationAnnouncementsTemplatesPanel/>}

          {/* DELIVERY LOGS TAB */}
{activeTab === 'logs' && <SuperadminCommunicationAnnouncementsLogsPanel/>}

          {/* PROVIDER STATUS TAB */}
{activeTab === 'providers' && <SuperadminCommunicationAnnouncementsProvidersPanel/>}

        </div>
      </div>
    </div>
  );
}
