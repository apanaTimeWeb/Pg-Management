'use client';

import { useOwnerNoticesAnnouncementsSample } from '../owner_notices_announcements_hooks/useOwnerNoticesAnnouncementsSample';
import { OwnerNoticesAnnouncementsSampleHeader } from './OwnerNoticesAnnouncementsSampleHeader';
import { OwnerNoticesAnnouncementsSampleList } from './OwnerNoticesAnnouncementsSampleList';
import { OwnerNoticesAnnouncementsSampleDraft } from './OwnerNoticesAnnouncementsSampleDraft';
import { OwnerNoticesAnnouncementsSampleAudience } from './OwnerNoticesAnnouncementsSampleAudience';
import { OwnerNoticesAnnouncementsSamplePreview } from './OwnerNoticesAnnouncementsSamplePreview';

/** Preserves original list and three-step local wizard; state remains mounted at Main. */
export function OwnerNoticesAnnouncementsSampleMain() {
  const { searchTerm, setSearchTerm, viewState, setViewState, formData, setFormData, filteredNotices, createNotice, publishNotice } = useOwnerNoticesAnnouncementsSample();
  return (
    <div className="w-full space-y-6">
      <OwnerNoticesAnnouncementsSampleHeader viewState={viewState} createNotice={createNotice} setViewState={setViewState} />
      {viewState === 'list' && <OwnerNoticesAnnouncementsSampleList filteredNotices={filteredNotices} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />}
      {viewState === 'create' && <OwnerNoticesAnnouncementsSampleDraft formData={formData} setFormData={setFormData} setViewState={setViewState} />}
      {viewState === 'audience' && <OwnerNoticesAnnouncementsSampleAudience formData={formData} setFormData={setFormData} setViewState={setViewState} />}
      {viewState === 'preview' && <OwnerNoticesAnnouncementsSamplePreview formData={formData} setViewState={setViewState} publishNotice={publishNotice} />}
    </div>
  );
}
