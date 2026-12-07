// RESPONSIBILITY: Pricing Plans Panel presentation within the owning preview capability.
'use client';
import { Package, Check, X, Edit, Copy, Archive } from 'lucide-react';

export function SuperadminPlansSubscriptionsPricingPlansPanel() {
  const plans = [
    { 
      name: 'Basic', price: '₹999/mo', yearly: '₹9,990/yr', users: 'Up to 50', pgs: '1 PG', storage: '5 GB', 
      features: ['Student Management', 'Fees Collection', 'Basic Reports'], 
      missing: ['Mess Management', 'API Access', 'WhatsApp Alerts'],
      status: 'Active', color: 'text-info' 
    },
    { 
      name: 'Professional', price: '₹2,499/mo', yearly: '₹24,990/yr', users: 'Up to 250', pgs: '5 PGs', storage: '20 GB', 
      features: ['Everything in Basic', 'Mess Management', 'WhatsApp Alerts', 'Advanced Analytics'], 
      missing: ['API Access', 'White-labeling'],
      status: 'Active', color: 'text-text-primary', popular: true 
    },
    { 
      name: 'Enterprise', price: '₹5,999/mo', yearly: '₹59,990/yr', users: 'Unlimited', pgs: 'Unlimited', storage: '100 GB', 
      features: ['Everything in Pro', 'API Access', 'White-labeling', 'Dedicated Support Manager'], 
      missing: [],
      status: 'Active', color: 'text-warning' 
    }
  ];

  return (
            <div className="space-y-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-text-primary flex items-center gap-2">
                  <Package className="w-6 h-6 text-text-primary" /> Active Plans
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan, i) => (
                  <div key={i} className={`bg-card border ${plan.popular ? 'border-primary shadow-lg ring-4 ring-border-focus scale-105' : 'border-border shadow-sm'} rounded-3xl p-6 flex flex-col relative overflow-hidden motion-safe:transition-all hover:shadow-xl`}>
                    {plan.popular && <div className="absolute top-4 right-[-30px] bg-primary-subtle text-text-primary text-[10px] font-black uppercase tracking-wider py-1 px-10 rotate-45">Most Popular</div>}
                    
                    <h3 className={`text-2xl font-black mb-1 ${plan.color}`}>{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-3xl font-black text-text-primary">{plan.price.split('/')[0]}</span>
                      <span className="text-sm font-bold text-text-secondary">/{plan.price.split('/')[1] ?? ''}</span>
                    </div>
                    
                    <div className="space-y-4 flex-1">
                      <div className="flex justify-between text-sm border-b border-border pb-2">
                        <span className="text-text-secondary font-medium">Students</span>
                        <span className="font-bold text-text-primary">{plan.users}</span>
                      </div>
                      <div className="flex justify-between text-sm border-b border-border pb-2">
                        <span className="text-text-secondary font-medium">Max PGs</span>
                        <span className="font-bold text-text-primary">{plan.pgs}</span>
                      </div>
                      <div className="flex justify-between text-sm border-b border-border pb-2">
                        <span className="text-text-secondary font-medium">Storage</span>
                        <span className="font-bold text-text-primary">{plan.storage}</span>
                      </div>
                      
                      <div className="pt-2 space-y-2">
                        {plan.features.map((f, j) => (
                          <div key={j} className="flex items-start gap-2 text-sm">
                            <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                            <span className="font-medium text-text-primary">{f}</span>
                          </div>
                        ))}
                        {plan.missing.map((f, j) => (
                          <div key={j} className="flex items-start gap-2 text-sm opacity-50">
                            <X className="w-4 h-4 text-danger shrink-0 mt-0.5" />
                            <span className="font-medium text-text-secondary line-through">{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-8 pt-4 border-t border-border flex gap-2">
                      <button type="button" disabled aria-disabled="true" className="flex-1 p-2 bg-page hover:bg-primary-subtle text-text-primary rounded-xl font-bold motion-safe:transition-colors tooltip flex justify-center items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Edit Plan"><Edit className="w-4 h-4" /> Edit</button>
                      <button type="button" disabled aria-disabled="true" className="p-2 bg-page hover:bg-info-bg text-info rounded-xl font-bold motion-safe:transition-colors tooltip disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Duplicate" aria-label="Duplicate"><Copy className="w-4 h-4"  aria-hidden="true"/></button>
                      <button type="button" disabled aria-disabled="true" className="p-2 bg-page hover:bg-warning-bg text-warning rounded-xl font-bold motion-safe:transition-colors tooltip disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Archive" aria-label="Archive"><Archive className="w-4 h-4"  aria-hidden="true"/></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
  );
}
