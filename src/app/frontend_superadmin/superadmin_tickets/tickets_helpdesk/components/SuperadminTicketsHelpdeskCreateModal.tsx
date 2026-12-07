// RESPONSIBILITY: Renders the SuperadminTicketsHelpdeskCreateModal component.
import React, { useId } from 'react';

import type { SuperadminTicketsHelpdeskCreateModalProps } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/types/SuperadminTicketsHelpdesk.types';

export const SuperadminTicketsHelpdeskCreateModal: React.FC<SuperadminTicketsHelpdeskCreateModalProps> = ({
  isOpen,
  onClose,
  owners,
  formData,
  setFormData,
  onSubmit
}) => {
  const id = useId();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="bg-card border border rounded-[var(--radius-xl,16px)] p-6 max-w-md w-full shadow-2xl motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95">
        <h3 className="text-lg font-bold text-primary mb-4">Create Ticket on Behalf</h3>
        <p role="status" className="mb-4 text-sm text-text-secondary">Local demonstration only. No live support request is sent.</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label htmlFor={id+'-ownerId'} className="block text-xs font-medium text-secondary mb-1">Select Owner *</label>
            <select 
              required 
              id={id+'-ownerId'} value={formData.ownerId} 
              onChange={e => setFormData({ ...formData, ownerId: e.target.value })} 
              className="w-full bg-input border border text-primary p-2.5 rounded-[var(--radius-md,8px)] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none text-sm motion-safe:transition-colors"
            >
              <option value="">-- Choose Owner --</option>
              {owners.map(o => <option key={o.id} value={o.id}>{o.businessName}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={id+'-title'} className="block text-xs font-medium text-secondary mb-1">Title *</label>
            <input 
              type="text" 
              required 
              id={id+'-title'} value={formData.title} 
              onChange={e => setFormData({ ...formData, title: e.target.value })} 
              className="w-full bg-input border border text-primary p-2.5 rounded-[var(--radius-md,8px)] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none text-sm motion-safe:transition-colors" 
              placeholder="E.g. Cannot access dashboard"
            />
          </div>
          <div>
            <label htmlFor={id+'-description'} className="block text-xs font-medium text-secondary mb-1">Description *</label>
            <textarea 
              required 
              id={id+'-description'} value={formData.description} 
              onChange={e => setFormData({ ...formData, description: e.target.value })} 
              rows={3} 
              className="w-full bg-input border border text-primary p-2.5 rounded-[var(--radius-md,8px)] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none text-sm motion-safe:transition-colors resize-none" 
              placeholder="Describe the issue in detail..."
            />
          </div>
          <div>
            <label htmlFor={id+'-priority'} className="block text-xs font-medium text-secondary mb-1">Priority *</label>
            <select 
              id={id+'-priority'} value={formData.priority} 
              onChange={e => setFormData({ ...formData, priority: e.target.value })} 
              className="w-full bg-input border border text-primary p-2.5 rounded-[var(--radius-md,8px)] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none text-sm motion-safe:transition-colors"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
          <div className="pt-4 border-t border flex justify-end gap-3 mt-6">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 text-sm font-medium text-primary bg-transparent border border hover:bg-page rounded-[var(--radius-md,8px)] motion-safe:transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-6 py-2 text-sm font-medium bg-primary-subtle text-text-primary border border-border hover:bg-overlay rounded-[var(--radius-md,8px)] motion-safe:transition-colors shadow-sm"
            >
              Create Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
