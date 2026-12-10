'use client';

import { Edit3, Send } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';
import type { OwnerNoticesAnnouncementsForm, OwnerNoticesAnnouncementsProperty } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsTypes';

/** Original stored notices form presentation. */
export function OwnerNoticesAnnouncementsForm({ showForm, form, setForm, editId, properties, saveNotice, saving, cancelForm }: { showForm: boolean; form: OwnerNoticesAnnouncementsForm; setForm: Dispatch<SetStateAction<OwnerNoticesAnnouncementsForm>>; editId: string | null; properties: OwnerNoticesAnnouncementsProperty[]; saveNotice: () => void; saving: boolean; cancelForm: () => void }) {
  return (
    <>
{showForm && (
        <div className="bg-card border border-[#2D7D9A]/40 rounded-2xl p-6 shadow-lg">
          <h2 className="text-base font-bold text-primary mb-5 flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-[#2D7D9A]" /> {editId ? 'Edit Notice' : 'Create New Notice'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs font-semibold text-secondary uppercase tracking-wider block mb-1.5">Title *</label>
              <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                placeholder="e.g. Water supply shutdown on Sunday..."
                className="w-full bg-input border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none focus:border-[#2D7D9A] transition-colors" />
            </div>
            <div>
              <label className="text-xs font-semibold text-secondary uppercase tracking-wider block mb-1.5">Category</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                className="w-full bg-input border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none focus:border-[#2D7D9A] transition-colors">
                <option value="general">General</option>
                <option value="rent">Rent & Finance</option>
                <option value="maintenance">Maintenance</option>
                <option value="food">Food & Mess</option>
                <option value="event">Events</option>
                <option value="safety">Safety</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-secondary uppercase tracking-wider block mb-1.5">Priority</label>
              <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}
                className="w-full bg-input border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none focus:border-[#2D7D9A] transition-colors">
                <option value="high">🔴 Urgent</option>
                <option value="medium">🟡 Important</option>
                <option value="low">🟢 Normal</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-secondary uppercase tracking-wider block mb-1.5">Target PG</label>
              <select value={form.targetPG} onChange={e => setForm(f => ({ ...f, targetPG: e.target.value }))}
                className="w-full bg-input border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none focus:border-[#2D7D9A] transition-colors">
                <option value="all">All PGs</option>
                {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          </div>
          <div className="mb-5">
            <label className="text-xs font-semibold text-secondary uppercase tracking-wider block mb-1.5">Content *</label>
            <textarea value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
              rows={4} placeholder="Write the notice content here..."
              className="w-full bg-input border border-border rounded-lg px-3 py-2.5 text-sm text-primary outline-none focus:border-[#2D7D9A] transition-colors resize-none" />
          </div>
          <div className="flex gap-3">
            <button onClick={saveNotice} disabled={saving || !form.title.trim() || !form.content.trim()}
              className="flex items-center gap-2 px-6 py-2.5 bg-[#2D7D9A] text-white rounded-lg text-sm font-semibold hover:bg-[#1a6680] transition-colors disabled:opacity-50">
              <Send className="w-4 h-4" /> {saving ? 'Publishing...' : editId ? 'Update Notice' : 'Publish Notice'}
            </button>
            <button onClick={cancelForm}
              className="px-4 py-2.5 bg-page border border-border text-secondary rounded-lg text-sm font-medium hover:text-primary transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}
