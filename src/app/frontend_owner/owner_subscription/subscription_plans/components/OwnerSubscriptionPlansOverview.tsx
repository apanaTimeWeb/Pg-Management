'use client';

import { Crown, CheckCircle2, AlertCircle, Building, Users } from 'lucide-react';

/** Existing plan summary and quota meters. */
type Plan = { id: string; name: string; price: number; maxProperties: number; maxBeds: number; maxStaff: number; features?: string[] };
type Usage = { properties: number; staff: number; students: number };
export function OwnerSubscriptionPlansOverview({ plan, usage }: { plan: Plan | null | undefined; usage: Usage }) {
  const getMeterColor = (current: number, max: number) => {
    const ratio = max === 0 ? 0 : current / max;
    if (ratio >= 0.9) return 'bg-danger';
    if (ratio >= 0.75) return 'bg-warning';
    return 'bg-primary';
  };

  return (
      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Current Plan Overview */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary-subtle rounded-full flex items-center justify-center">
                <Crown className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-[16px] font-bold text-primary">Current Plan</h2>
                <div className="text-[14px] text-primary font-semibold">{plan ? plan.name : 'No Active Plan'}</div>
              </div>
            </div>
            
            {plan ? (
              <p className="text-sm text-secondary mb-6 leading-relaxed">
                You are currently on the {plan.name} plan. This plan allows you to manage up to {plan.maxProperties === 999 ? 'Unlimited' : plan.maxProperties} properties and {plan.maxBeds === 9999 ? 'Unlimited' : plan.maxBeds} beds.
              </p>
            ) : (
              <p className="text-sm text-secondary mb-6 leading-relaxed">
                You do not have an active plan. Please purchase a subscription to unlock PG management features.
              </p>
            )}
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex flex-col">
                <span className="text-secondary">Status</span>
                <span className={`font-semibold flex items-center gap-1 ${plan ? 'text-success' : 'text-danger'}`}>
                  {plan ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />} {plan ? 'Active' : 'Inactive - Pending Purchase'}
                </span>
              </div>
              {plan && (
                <>
                  <div className="w-px h-8 bg-border"></div>
                  <div className="flex flex-col">
                    <span className="text-secondary">Billing Cycle</span>
                    <span className="font-semibold text-primary">Monthly</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Usage Meters */}
          <div className="space-y-5 bg-page p-5 rounded-md border border-border">
            <h3 className="font-semibold text-[14px] text-primary mb-4">Resource Usage</h3>
            
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-secondary flex items-center gap-1"><Building className="w-3 h-3"/> Properties</span>
                <span className="font-medium text-primary">{usage.properties} / {plan ? (plan.maxProperties === 999 ? '∞' : plan.maxProperties) : 0}</span>
              </div>
              <div className="h-2 bg-border rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${getMeterColor(usage.properties, plan?.maxProperties || 0)} motion-safe:transition-all duration-500`} 
                     style={{ width: `${Math.min(100, plan && plan.maxProperties > 0 ? (usage.properties / plan.maxProperties) * 100 : 0)}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-secondary flex items-center gap-1"><Users className="w-3 h-3"/> Staff Accounts</span>
                <span className="font-medium text-primary">{usage.staff} / {plan ? (plan.maxStaff === 999 ? '∞' : plan.maxStaff) : 0}</span>
              </div>
              <div className="h-2 bg-border rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${getMeterColor(usage.staff, plan?.maxStaff || 0)} motion-safe:transition-all duration-500`} 
                     style={{ width: `${Math.min(100, plan && plan.maxStaff > 0 ? (usage.staff / plan.maxStaff) * 100 : 0)}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}
