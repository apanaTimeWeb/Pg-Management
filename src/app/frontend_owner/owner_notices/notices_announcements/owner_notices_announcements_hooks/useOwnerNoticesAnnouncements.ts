'use client';

import { useState, useEffect } from 'react';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { getSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { EMPTY_FORM } from '../owner_notices_announcements_constants/OwnerNoticesAnnouncementsConstants';
import type { OwnerNoticesAnnouncementsRecord, OwnerNoticesAnnouncementsBroadcast, OwnerNoticesAnnouncementsChannels } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsTypes';

/** Original browser-storage notices and simulated broadcast orchestration. Preserves session read,
 * property filtering, first-property fallback, soft deletion, last-ten history and timer behavior.
 * No HTTP or real channel delivery. No error-handling or target selection semantics changed.
 */
export function useOwnerNoticesAnnouncements() {
  if (typeof window !== 'undefined') getSession();
  const { properties, selectedPropertyId } = useOwnerPropertyContext();

  const [notices, setNotices] = useState<OwnerNoticesAnnouncementsRecord[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState<string | null>(null);
  const [broadcastMsg, setBroadcastMsg] = useState('');
  const [broadcastChannels, setBroadcastChannels] = useState<OwnerNoticesAnnouncementsChannels>({ whatsapp: true, sms: false, email: false, push: false });
  const [broadcastHistory, setBroadcastHistory] = useState<OwnerNoticesAnnouncementsBroadcast[]>([]);
  const [saving, setSaving] = useState(false);
  const [broadcasting, setBroadcasting] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const loadNotices = () => {
    const all: OwnerNoticesAnnouncementsRecord[] = JSON.parse(localStorage.getItem('spg_notices') || '[]');
    const hist: OwnerNoticesAnnouncementsBroadcast[] = JSON.parse(localStorage.getItem('spg_broadcast_history') || '[]');
    const filtered = selectedPropertyId === 'all' ? all.filter(n => !n.isDeleted) : all.filter(n => n.propertyId === selectedPropertyId && !n.isDeleted);
    setNotices(filtered);
    setBroadcastHistory(hist.slice(-10).reverse());
  };

  useEffect(() => { loadNotices(); }, [selectedPropertyId]);

  const saveNotice = () => {
    if (!form.title.trim() || !form.content.trim()) return;
    setSaving(true);
    const all: OwnerNoticesAnnouncementsRecord[] = JSON.parse(localStorage.getItem('spg_notices') || '[]');
    const propId = selectedPropertyId === 'all' ? (properties[0]?.id || 'prop_1') : selectedPropertyId;
    const now = new Date().toISOString();

    if (editId) {
      const updated = all.map(n => n.id === editId ? { ...n, ...form, propertyId: propId, updatedAt: now } : n);
      localStorage.setItem('spg_notices', JSON.stringify(updated));
      showToast('Notice updated successfully!');
    } else {
      const newNotice = { id: `not_${Date.now()}`, ...form, propertyId: propId, targetRole: 'all', createdAt: now, updatedAt: now, isDeleted: false };
      localStorage.setItem('spg_notices', JSON.stringify([...all, newNotice]));
      showToast('Notice published successfully!');
    }
    setForm(EMPTY_FORM);
    setEditId(null);
    setShowForm(false);
    setSaving(false);
    loadNotices();
  };

  const deleteNotice = (id: string) => {
    const all: OwnerNoticesAnnouncementsRecord[] = JSON.parse(localStorage.getItem('spg_notices') || '[]');
    const updated = all.map(n => n.id === id ? { ...n, isDeleted: true } : n);
    localStorage.setItem('spg_notices', JSON.stringify(updated));
    showToast('Notice deleted.');
    loadNotices();
  };

  const startEdit = (notice: OwnerNoticesAnnouncementsRecord) => {
    setForm({ title: notice.title, category: notice.category || 'general', priority: notice.priority || 'medium', content: notice.content, targetPG: 'all' });
    setEditId(notice.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sendBroadcast = () => {
    if (!broadcastMsg.trim()) return;
    setBroadcasting(true);
    const hist: OwnerNoticesAnnouncementsBroadcast[] = JSON.parse(localStorage.getItem('spg_broadcast_history') || '[]');
    const channels = Object.entries(broadcastChannels).filter(([, v]) => v).map(([k]) => k);
    const newEntry = {
      id: `bcast_${Date.now()}`,
      message: broadcastMsg,
      channels,
      sentAt: new Date().toISOString(),
      deliveredCount: 10,
      status: 'Delivered',
    };
    hist.push(newEntry);
    localStorage.setItem('spg_broadcast_history', JSON.stringify(hist));
    setTimeout(() => {
      setBroadcastMsg('');
      setBroadcasting(false);
      showToast(`✅ Broadcast sent via ${channels.join(', ')}!`);
      loadNotices();
    }, 800);
  };

  const toggleForm = () => { setForm(EMPTY_FORM); setEditId(null); setShowForm(!showForm); };
  const cancelForm = () => { setShowForm(false); setEditId(null); setForm(EMPTY_FORM); };
  return { properties, notices, showForm, form, setForm, editId, broadcastMsg, setBroadcastMsg, broadcastChannels, setBroadcastChannels, broadcastHistory, saving, broadcasting, toast, loadNotices, saveNotice, deleteNotice, startEdit, sendBroadcast, toggleForm, cancelForm };
}
