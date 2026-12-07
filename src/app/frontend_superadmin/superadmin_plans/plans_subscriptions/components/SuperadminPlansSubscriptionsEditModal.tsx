// RESPONSIBILITY: Renders the SuperadminPlansSubscriptionsEditModal component.
import React, { useId } from 'react';
import { X, Save } from 'lucide-react';

import type { SuperadminPlansSubscriptionsEditModalProps } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/types/SuperadminPlansSubscriptions.types';

export const SuperadminPlansSubscriptionsEditModal: React.FC<SuperadminPlansSubscriptionsEditModalProps> = ({ editPlan, setEditPlan, onSave }) => {
  const id = useId();
  if (!editPlan) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="bg-card border border rounded-[var(--radius-xl,16px)] p-6 max-w-md w-full shadow-2xl motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-primary uppercase">Edit {editPlan.name} Plan</h3>
          <button 
            type="button" aria-label="Close plan editor" onClick={() => setEditPlan(null)} 
            className="text-secondary hover:text-primary motion-safe:transition-colors"
          >
            <X className="w-5 h-5"/>
          </button>
        </div>
        
        <p role="status" className="mb-4 text-sm text-text-secondary">Local demonstration only. This form does not change live subscriptions.</p>
        <form onSubmit={onSave} className="space-y-4">
          <div>
            <label htmlFor={id+'-price'} className="block text-xs font-medium text-secondary mb-1">Monthly Price (₹)</label>
            <input 
              type="number" 
              required 
              min="0" 
              id={id+'-price'} value={editPlan.price} 
              onChange={e => setEditPlan({ ...editPlan, price: parseInt(e.target.value) || 0 })} 
              className="w-full bg-input border border text-primary p-2.5 rounded-[var(--radius-md,8px)] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none motion-safe:transition-colors" 
            />
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor={id+'-maxProperties'} className="block text-xs font-medium text-secondary mb-1">Properties</label>
              <input 
                type="number" 
                required 
                min="1" 
                id={id+'-maxProperties'} value={editPlan.maxProperties} 
                onChange={e => setEditPlan({ ...editPlan, maxProperties: parseInt(e.target.value) || 0 })} 
                className="w-full bg-input border border text-primary p-2 rounded-[var(--radius-md,8px)] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none motion-safe:transition-colors" 
              />
            </div>
            <div>
              <label htmlFor={id+'-maxBeds'} className="block text-xs font-medium text-secondary mb-1">Beds</label>
              <input 
                type="number" 
                required 
                min="1" 
                id={id+'-maxBeds'} value={editPlan.maxBeds} 
                onChange={e => setEditPlan({ ...editPlan, maxBeds: parseInt(e.target.value) || 0 })} 
                className="w-full bg-input border border text-primary p-2 rounded-[var(--radius-md,8px)] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none motion-safe:transition-colors" 
              />
            </div>
            <div>
              <label htmlFor={id+'-maxStaff'} className="block text-xs font-medium text-secondary mb-1">Staff</label>
              <input 
                type="number" 
                required 
                min="1" 
                id={id+'-maxStaff'} value={editPlan.maxStaff} 
                onChange={e => setEditPlan({ ...editPlan, maxStaff: parseInt(e.target.value) || 0 })} 
                className="w-full bg-input border border text-primary p-2 rounded-[var(--radius-md,8px)] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none motion-safe:transition-colors" 
              />
            </div>
          </div>

          <div className="pt-4 border-t border flex justify-end gap-3 mt-6">
            <button 
              type="button" 
              onClick={() => setEditPlan(null)} 
              className="px-4 py-2 text-sm font-medium text-primary bg-transparent border border hover:bg-page rounded-[var(--radius-md,8px)] motion-safe:transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-6 py-2 flex items-center gap-2 text-sm font-medium bg-primary-subtle text-text-primary border border-border hover:bg-overlay rounded-[var(--radius-md,8px)] motion-safe:transition-colors shadow-sm"
            >
              <Save className="w-4 h-4"/> Save Plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
