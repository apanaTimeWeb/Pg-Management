// RESPONSIBILITY: Renders the SuperadminOwnersDetailSidebar component.
import React, { useEffect, useState } from 'react';
import { Key, Power } from 'lucide-react';

import type { Owner360Data } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/types/superadmin_owners_detail.types';

interface SidebarProps {
  data: Owner360Data;
  onResetPasswordClick: () => void;
  onToggleStatus: () => void;
  onAddNote: (note: string) => void;
}

export const SuperadminOwnersDetailSidebar: React.FC<SidebarProps> = ({ 
  data, 
  onResetPasswordClick, 
  onToggleStatus, 
  onAddNote 
}) => {
  const [note, setNote] = useState('');
  const { owner, user } = data;
  const isDirty=note.length>0;
  useEffect(()=>{
    if(!isDirty)return;
    const warn=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue='';};
    window.addEventListener('beforeunload',warn);
    return()=>window.removeEventListener('beforeunload',warn);
  },[isDirty]);


  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (note.trim()) onAddNote(note.trim());
  };

  return (
    <div className="space-y-6">
      <div className="bg-card border border rounded-lg p-6 shadow-sm">
        <h2 className="text-[16px] font-semibold text-text-primary mb-4">Contact Info</h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between border-b border pb-2">
            <span className="text-text-secondary">Email</span>
            <span className="text-primary font-medium truncate max-w-[200px]" title={owner.email}>{owner.email}</span>
          </div>
          <div className="flex justify-between border-b border pb-2">
            <span className="text-text-secondary">Phone</span>
            <span className="text-primary font-medium">{owner.phone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Address</span>
            <span className="text-primary font-medium text-right max-w-[150px] truncate" title={owner.address}>{owner.address || '-'}</span>
          </div>
        </div>
      </div>

      <div className="bg-card border border rounded-lg p-6 shadow-sm">
        <h2 className="text-[16px] font-semibold text-text-primary mb-4">Administrative Actions</h2>
        <div className="space-y-3">
          <button 
            type="button" onClick={onResetPasswordClick} 
            className="w-full flex items-center justify-center gap-2 p-3 text-sm font-medium text-text-primary bg-page hover:bg-border border border rounded-md motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
          >
            <Key className="w-4 h-4 text-info" /> Reset Password
          </button>
          <button 
            type="button" onClick={onToggleStatus} 
            className={`w-full flex items-center justify-center gap-2 p-3 text-sm font-medium border rounded-md motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page ${
              user?.status === 'Active' 
                ? 'text-text-primary bg-danger-bg border-danger hover:bg-overlay' 
                : 'text-text-primary bg-success-bg border-success hover:bg-overlay'
            }`}
          >
            <Power className="w-4 h-4" /> {user?.status === 'Active' ? 'Suspend Account' : 'Activate Account'}
          </button>
        </div>
      </div>
      
      <div className="bg-card border border rounded-lg p-6 shadow-sm">
        <h2 className="text-[16px] font-semibold text-text-primary mb-4">Internal Notes</h2>
        <form onSubmit={handleNoteSubmit} className="space-y-3">
          <textarea 
            className="w-full bg-input border border rounded-md p-3 text-text-primary text-sm focus:outline-none focus:border-primary resize-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
            rows={3} 
            aria-label="Draft internal note" placeholder="Draft note (not saved in this preview)..."
            value={note} 
            onChange={e => setNote(e.target.value)} 
            required
          />
          <button type="button" disabled={!isDirty} onClick={()=>setNote('')} className="w-full min-h-[44px] border border-border rounded-md focus-visible:ring-2 focus-visible:ring-border-focus disabled:opacity-50">Clear draft note</button>
          <button 
            type="submit" 
            className="w-full py-2 bg-page border border text-text-primary font-medium rounded-md text-sm hover:bg-border motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
          >
            Save Note
          </button>
        </form>
      </div>
    </div>
  );
};
