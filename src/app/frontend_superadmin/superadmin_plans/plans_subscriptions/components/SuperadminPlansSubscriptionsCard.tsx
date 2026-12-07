// RESPONSIBILITY: Renders the SuperadminPlansSubscriptionsCard component.
import React from 'react';
import { Check } from 'lucide-react';

import type { SuperadminPlansSubscriptionsCardProps } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/types/superadmin_plans_subscriptions.types';

export const SuperadminPlansSubscriptionsCard: React.FC<SuperadminPlansSubscriptionsCardProps> = ({ plan, onEditClick }) => {
  return (
    <div className="bg-card border border rounded-lg overflow-hidden shadow-sm flex flex-col hover:shadow-lg motion-safe:transition-shadow">
      <div className={`p-6 border-b border text-center ${plan.id === 'platinum' ? 'bg-primary-subtle' : ''}`}>
        <h2 className="text-xl font-bold text-text-primary uppercase">{plan.name}</h2>
        <div className="mt-4 flex items-baseline justify-center gap-1">
          <span className="text-3xl font-extrabold text-text-primary">₹{plan.price.toLocaleString('en-IN')}</span>
          <span className="text-text-secondary font-medium">/mo</span>
        </div>
        <button 
          type="button" onClick={() => onEditClick(plan)}
          className="mt-6 w-full py-2 border border-primary text-text-primary font-medium rounded-md hover:bg-primary-subtle hover:text-text-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"
        >
          Edit Configuration
        </button>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="space-y-4 mb-6">
          <div className="flex justify-between items-center text-sm border-b border pb-2">
            <span className="text-text-secondary">Max Properties</span>
            <span className="font-bold text-text-primary">{plan.maxProperties === 999 ? 'Unlimited' : plan.maxProperties}</span>
          </div>
          <div className="flex justify-between items-center text-sm border-b border pb-2">
            <span className="text-text-secondary">Max Beds</span>
            <span className="font-bold text-text-primary">{plan.maxBeds === 9999 ? 'Unlimited' : plan.maxBeds.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between items-center text-sm border-b border pb-2">
            <span className="text-text-secondary">Max Staff</span>
            <span className="font-bold text-text-primary">{plan.maxStaff === 999 ? 'Unlimited' : plan.maxStaff}</span>
          </div>
        </div>

        <div className="text-[11px] font-bold text-text-secondary uppercase tracking-wider mb-3">Included Features</div>
        <ul className="space-y-3 flex-1">
          {plan.features.map(f => (
            <li key={f} className="flex items-start gap-2 text-sm text-primary">
              <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
              <span className="capitalize">{f.replace('_', ' ')}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
