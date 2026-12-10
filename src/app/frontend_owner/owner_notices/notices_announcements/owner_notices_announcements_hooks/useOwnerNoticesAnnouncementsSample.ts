'use client';

import { useState } from 'react';
import { Megaphone } from 'lucide-react';
import { OWNER_NOTICES_ANNOUNCEMENTS_SAMPLE } from '../owner_notices_announcements_constants/OwnerNoticesAnnouncementsSampleConstants';
import type { OwnerNoticesAnnouncementsSampleView } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsSampleTypes';

/** Original transient wizard state, title/content search, reset and local-only publish. */
export function useOwnerNoticesAnnouncementsSample() {
  const [noticesList, setNoticesList] = useState(OWNER_NOTICES_ANNOUNCEMENTS_SAMPLE);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewState, setViewState] = useState<OwnerNoticesAnnouncementsSampleView>('list');
  const [formData, setFormData] = useState({ title: '', type: 'General announcement', content: '', audience: 'All Students' });

  const filteredNotices = noticesList.filter(notice => {
    if (searchTerm && !notice.title.toLowerCase().includes(searchTerm.toLowerCase()) && !notice.content.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const createNotice = () => {
              setFormData({ title: '', type: 'General announcement', content: '', audience: 'All Students' });
              setViewState('create');
  };
  const publishNotice = () => {
                  setNoticesList([{
                    id: noticesList.length + 1,
                    title: formData.title || 'Untitled Notice',
                    type: formData.type,
                    content: formData.content,
                    audience: formData.audience,
                    date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
                    readStatus: '0 / 210',
                    icon: Megaphone,
                    color: 'text-[#F5A623]',
                    bg: 'bg-orange-50'
                  }, ...noticesList]);
                  alert('Notice Published Successfully!');
                  setViewState('list');
  };
  return { searchTerm, setSearchTerm, viewState, setViewState, formData, setFormData, filteredNotices, createNotice, publishNotice };
}
