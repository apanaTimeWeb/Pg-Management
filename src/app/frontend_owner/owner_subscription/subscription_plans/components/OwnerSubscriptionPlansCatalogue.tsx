'use client';

import { Building, Bed, Users, ShieldCheck, CreditCard } from 'lucide-react';

/** Existing plan catalogue and selection callback. Does not process payments. */
type Plan = { id: string; name: string; price: number; maxProperties: number; maxBeds: number; maxStaff: number; features?: string[] };
export function OwnerSubscriptionPlansCatalogue({ plan, allPlans, handleOpenPaymentModal }: { plan: Plan | null | undefined; allPlans: Plan[]; handleOpenPaymentModal: (plan: Plan) => void }) {
  return (
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-[22px] font-bold text-primary mb-2">Upgrade Your Plan</h2>
          <p className="text-[14px] text-secondary">
            Unlock more properties, higher staff limits, and advanced features by upgrading to a higher tier plan. Payments are processed securely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(allPlans || []).map((p) => {
            const isActive = plan?.id === p.id;

            return (
              <div 
                key={p.id} 
                className={`relative bg-card border rounded-lg p-6 flex flex-col motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl
                  ${isActive ? 'border-primary shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'border-border'}
                `}
              >
                {/* Active Badge */}
                {isActive && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                    Current Plan
                  </div>
                )}

                <div className="text-center mb-6 pt-2">
                  <h3 className="text-[18px] font-bold text-primary mb-2">{p.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-[28px] font-bold text-primary">₹{p.price.toLocaleString('en-IN')}</span>
                    <span className="text-[13px] text-secondary">/mo</span>
                  </div>
                </div>

                {/* Plan Limits */}
                <div className="space-y-4 mb-8 flex-1">
                  <div className="flex items-center gap-3 text-[14px] text-secondary">
                    <Building className="w-4 h-4 text-primary" />
                    <span>Up to <strong>{p.maxProperties === 999 ? 'Unlimited' : p.maxProperties}</strong> Properties</span>
                  </div>
                  <div className="flex items-center gap-3 text-[14px] text-secondary">
                    <Bed className="w-4 h-4 text-primary" />
                    <span>Up to <strong>{p.maxBeds === 9999 ? 'Unlimited' : p.maxBeds}</strong> Beds</span>
                  </div>
                  <div className="flex items-center gap-3 text-[14px] text-secondary">
                    <Users className="w-4 h-4 text-primary" />
                    <span>Up to <strong>{p.maxStaff === 999 ? 'Unlimited' : p.maxStaff}</strong> Staff</span>
                  </div>
                  
                  {/* Features */}
                  {(p.features || []).map((feat: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 text-[14px] text-secondary">
                      <ShieldCheck className="w-4 h-4 text-success shrink-0 mt-0.5" />
                      <span className="capitalize">{feat.replace(/_/g, ' ')}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleOpenPaymentModal(p)}
                  disabled={isActive}
                  className={`w-full py-3 px-4 rounded-md text-[14px] font-bold flex items-center justify-center gap-2 motion-safe:transition-all
                    ${isActive 
                      ? 'bg-page text-secondary border border-border cursor-not-allowed'
                      : 'bg-primary text-white hover:bg-primary-hover hover:shadow-lg'
                    }
                  `}
                >
                  {isActive ? (
                    'Current Plan'
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" /> Pay ₹{p.price.toLocaleString('en-IN')}
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
  );
}
