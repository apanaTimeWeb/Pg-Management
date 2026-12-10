'use client';

import { useOwnerNoticesAnnouncements } from '../owner_notices_announcements_hooks/useOwnerNoticesAnnouncements';
import { OwnerNoticesAnnouncementsToast } from './OwnerNoticesAnnouncementsToast';
import { OwnerNoticesAnnouncementsHeader } from './OwnerNoticesAnnouncementsHeader';
import { OwnerNoticesAnnouncementsStatistics } from './OwnerNoticesAnnouncementsStatistics';
import { OwnerNoticesAnnouncementsForm } from './OwnerNoticesAnnouncementsForm';
import { OwnerNoticesAnnouncementsBroadcast } from './OwnerNoticesAnnouncementsBroadcast';
import { OwnerNoticesAnnouncementsList } from './OwnerNoticesAnnouncementsList';
import { OwnerNoticesAnnouncementsHistory } from './OwnerNoticesAnnouncementsHistory';

/** Composes the original stored communication view; all business state remains in the hook. */
export function OwnerNoticesAnnouncementsMain() {
  const state = useOwnerNoticesAnnouncements();
  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <OwnerNoticesAnnouncementsToast toast={state.toast} />
      <OwnerNoticesAnnouncementsHeader showForm={state.showForm} toggleForm={state.toggleForm} />
      <OwnerNoticesAnnouncementsStatistics notices={state.notices} broadcastHistory={state.broadcastHistory} />
      <OwnerNoticesAnnouncementsForm showForm={state.showForm} form={state.form} setForm={state.setForm} editId={state.editId} properties={state.properties} saveNotice={state.saveNotice} saving={state.saving} cancelForm={state.cancelForm} />
      <OwnerNoticesAnnouncementsBroadcast broadcastMsg={state.broadcastMsg} setBroadcastMsg={state.setBroadcastMsg} broadcastChannels={state.broadcastChannels} setBroadcastChannels={state.setBroadcastChannels} sendBroadcast={state.sendBroadcast} broadcasting={state.broadcasting} />
      <OwnerNoticesAnnouncementsList notices={state.notices} loadNotices={state.loadNotices} startEdit={state.startEdit} deleteNotice={state.deleteNotice} />
      <OwnerNoticesAnnouncementsHistory broadcastHistory={state.broadcastHistory} />
    </div>
  );
}
