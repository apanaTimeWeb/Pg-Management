// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { 
  Megaphone, AlertTriangle, Droplets, Zap, Sparkles, Utensils, 
  Search, Users, DoorClosed, ChefHat, CheckCircle2, ChevronRight, 
  Eye, Send, FileText, CalendarClock, ShieldAlert
} from 'lucide-react';

import type { Step, NoticeType, Audience, BroadcastMessage } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_types/ManagerBroadcastsAnnouncementsTypes';
import { useManagerBroadcastsAnnouncements } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_hooks/useManagerBroadcastsAnnouncements';
import ManagerBroadcastsAnnouncementsHeader from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_components/ManagerBroadcastsAnnouncementsHeader';
import ManagerBroadcastsAnnouncementsProgress from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_components/ManagerBroadcastsAnnouncementsProgress';
import ManagerBroadcastsAnnouncementsCreate from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_components/ManagerBroadcastsAnnouncementsCreate';
import ManagerBroadcastsAnnouncementsAudience from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_components/ManagerBroadcastsAnnouncementsAudience';
import ManagerBroadcastsAnnouncementsReview from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_components/ManagerBroadcastsAnnouncementsReview';
import ManagerBroadcastsAnnouncementsActions from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_components/ManagerBroadcastsAnnouncementsActions';
import ManagerBroadcastsAnnouncementsPreview from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_components/ManagerBroadcastsAnnouncementsPreview';

export default function ManagerBroadcastsAnnouncementsMain() {
  const { broadcasts, addBroadcast, updateBroadcastStatus, loading } = useManagerBroadcastsAnnouncements();

  const [currentStep, setCurrentStep] = useState<Step>('create');
  
  // Notice Form State
  const [noticeType, setNoticeType] = useState<NoticeType>('General');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  // Audience State
  const [selectedAudience, setSelectedAudience] = useState<Audience>('All Students');
  
  const handleNext = () => {
    if (currentStep === 'create') setCurrentStep('audience');
    else if (currentStep === 'audience') setCurrentStep('preview');
  };

  const handleBack = () => {
    if (currentStep === 'preview') setCurrentStep('audience');
    else if (currentStep === 'audience') setCurrentStep('create');
  };

  const handlePublish = () => {
    const newBroadcast: BroadcastMessage = {
      id: `B-${Date.now()}`,
      type: noticeType === 'Emergency' ? 'alert' : noticeType === 'Critical Policy' ? 'alert' : 'general',
      title,
      message: description,
      target: selectedAudience as any,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      author: 'Manager',
      status: isPolicy ? 'scheduled' : 'active'
    };
    addBroadcast(newBroadcast);
    setTitle('');
    setDescription('');
    setNoticeType('General');
    setSelectedAudience('All Students');
    setCurrentStep('create');
    alert(isPolicy ? 'Request Sent for Approval' : 'Broadcast Published Successfully');
  };

  const isPolicy = noticeType === 'Critical Policy';

  const getIconForType = (type: NoticeType) => {
    switch (type) {
      case 'Water Shutdown': return <Droplets className="w-5 h-5 text-blue-500" />;
      case 'Electricity Maintenance': return <Zap className="w-5 h-5 text-yellow-500" />;
      case 'Cleaning Schedule': return <Sparkles className="w-5 h-5 text-teal-500" />;
      case 'Mess Timing': return <Utensils className="w-5 h-5 text-orange-500" />;
      case 'Room Inspection': return <Search className="w-5 h-5 text-indigo-500" />;
      case 'Emergency': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'Critical Policy': return <ShieldAlert className="w-5 h-5 text-purple-600" />;
      default: return <Megaphone className="w-5 h-5 text-gray-500" />;
    }
  };

  const getNoticeBgColor = () => {
    if (noticeType === 'Emergency') return 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900/50';
    if (isPolicy) return 'bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-900/50';
    if (noticeType === 'Water Shutdown' || noticeType === 'Electricity Maintenance') return 'bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-900/50';
    return 'bg-card border-border';
  };

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full min-h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Header */}
<ManagerBroadcastsAnnouncementsHeader />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
        
        {/* Left Side: Wizard Form */}
        <div className="bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col h-full overflow-hidden">
          
          {/* Progress Steps */}
<ManagerBroadcastsAnnouncementsProgress currentStep={currentStep} />

          {/* Step 1: Create Notice */}
          {currentStep === 'create' && (
<ManagerBroadcastsAnnouncementsCreate {...{ noticeType, setNoticeType, title, setTitle, description, setDescription }} />
          )}

          {/* Step 2: Audience */}
          {currentStep === 'audience' && (
<ManagerBroadcastsAnnouncementsAudience {...{ selectedAudience, setSelectedAudience }} />
          )}

          {/* Step 3: Publish / Preview Info */}
          {currentStep === 'preview' && (
<ManagerBroadcastsAnnouncementsReview {...{ selectedAudience, isPolicy }} />
          )}

          {/* Footer Actions */}
<ManagerBroadcastsAnnouncementsActions {...{ currentStep, title, description, isPolicy, handleBack, handleNext, handlePublish }} />
        </div>

        {/* Right Side: Live Preview */}
<ManagerBroadcastsAnnouncementsPreview {...{ title, description, noticeType, isPolicy, broadcasts, getNoticeBgColor, getIconForType }} />

      </div>

    </div>
  );
}