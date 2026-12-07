// RESPONSIBILITY: Renders the SuperadminTicketsHelpdeskHeader component.
import React from 'react';
import { Plus } from 'lucide-react';

import type { SuperadminTicketsHelpdeskHeaderProps } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/types/superadmin_tickets_helpdesk.types';

export const SuperadminTicketsHelpdeskHeader: React.FC<SuperadminTicketsHelpdeskHeaderProps> = ({ onCreateClick }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-text-primary">Support Tickets</h1>
        <p className="text-text-secondary text-sm mt-1">Manage issues reported by PG Owners.</p>
      </div>
      <button 
        type="button" onClick={onCreateClick} 
        className="inline-flex items-center gap-2 bg-primary-subtle text-text-primary border border-border px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-overlay motion-safe:transition-all shadow-sm focus:ring-2 focus:ring-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
      >
        <Plus className="w-4 h-4" /> Create on Behalf
      </button>
    </div>
  );
};
