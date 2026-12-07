'use client';
import { ChevronRight, ArrowRightLeft, Edit, Building2, MapPin, Bed, Users, FileText, ShieldAlert } from 'lucide-react';
import type { SuperadminPropertiesPortfolioSelectedProps } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/types/superadmin_properties_portfolio_preview.types';
export function SuperadminPropertiesPortfolioSelected({ selectedPG, setSelectedPG }: SuperadminPropertiesPortfolioSelectedProps) {
  return (
         <div className="bg-card border border-border/50 rounded-3xl shadow-lg motion-safe:animate-in motion-safe:slide-in-from-bottom-8 motion-safe:duration-xslow overflow-hidden min-h-[800px] flex flex-col">
            
            {/* Top Toolbar */}
            <div className="bg-bg-page/80 border-b border-border/50 p-4 flex justify-between items-center backdrop-blur">
               <button onClick={() => setSelectedPG(null)} className="px-4 py-2 bg-card border border-border/50 rounded-xl text-sm font-bold text-secondary hover:text-primary motion-safe:transition-colors flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 rotate-180" /> Back to Directory
               </button>
               <div className="flex gap-2">
                  <button disabled type="button" title="Unavailable: verified service or workflow required" className="px-4 py-2 bg-info-bg text-info hover:bg-info-bg rounded-xl text-sm font-bold motion-safe:transition-colors flex items-center gap-2"><ArrowRightLeft className="w-4 h-4"/> Login as Owner</button>
                  <button disabled type="button" title="Unavailable: verified service or workflow required" className="px-4 py-2 bg-theme-primary text-white hover:bg-theme-primary-hover shadow-md rounded-xl text-sm font-bold motion-safe:transition-colors flex items-center gap-2"><Edit className="w-4 h-4"/> Edit PG Config</button>
               </div>
            </div>

            <div className="flex-1 overflow-auto p-8 flex flex-col gap-8">
               
               {/* PG Hero Info */}
               <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="w-32 h-32 bg-primary-subtle rounded-3xl border-2 border-theme-primary/30 flex items-center justify-center shrink-0">
                     <Building2 className="w-12 h-12 text-theme-primary" />
                  </div>
                  <div className="flex-1">
                     <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-3xl font-black text-primary">{selectedPG.name}</h2>
                        <span className={`px-3 py-1 rounded-lg text-xs font-bold ${selectedPG.status === 'Active' ? 'bg-success-bg text-success' : selectedPG.status === 'Suspended' ? 'bg-danger-bg text-danger' : 'bg-warning-bg text-warning-fg'}`}>{selectedPG.status}</span>
                     </div>
                     <p className="text-secondary font-medium flex items-center gap-2 mb-4"><MapPin className="w-4 h-4"/> {selectedPG.city}, India • {selectedPG.id}</p>
                     
                     <div className="flex flex-wrap gap-6">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-purple-bg text-purple flex items-center justify-center font-bold">{selectedPG.owner.charAt(0)}</div>
                           <div>
                              <div className="text-xs font-bold text-secondary uppercase">Owner</div>
                              <div className="text-sm font-bold text-primary">{selectedPG.owner}</div>
                           </div>
                        </div>
                        <div className="h-10 w-px bg-border/50"></div>
                        <div>
                           <div className="text-xs font-bold text-secondary uppercase mb-1">Subscription Plan</div>
                           <div className="text-sm font-black text-theme-primary">{selectedPG.plan} Plan</div>
                        </div>
                        <div className="h-10 w-px bg-border/50"></div>
                        <div>
                           <div className="text-xs font-bold text-secondary uppercase mb-1">Created Date</div>
                           <div className="text-sm font-bold text-primary">{selectedPG.created}</div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Modular Grid Dashboard for Superadmin View */}
               <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  
                  {/* Occupancy Card */}
                  <div className="bg-bg-page border border-border/50 rounded-2xl p-6 flex flex-col justify-between group hover:border-theme-primary/50 motion-safe:transition-colors">
                     <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-card border border-border/50 rounded-xl group-hover:bg-primary-subtle group-hover:text-theme-primary motion-safe:transition-colors"><Bed className="w-5 h-5"/></div>
                        <span className="text-xs font-bold text-secondary uppercase tracking-wider">Occupancy</span>
                     </div>
                     <div>
                        <div className="flex items-end gap-2 mb-2">
                           <span className="text-3xl font-black text-primary">{selectedPG.occupiedBeds}</span>
                           <span className="text-sm font-bold text-secondary mb-1">/ {selectedPG.totalBeds} Beds</span>
                        </div>
                        <div className="h-1.5 w-full bg-card rounded-full overflow-hidden border border-border/50">
                           <div className="h-full bg-theme-primary" style={{width: `${(selectedPG.occupiedBeds / selectedPG.totalBeds) * 100}%`}}></div>
                        </div>
                     </div>
                  </div>

                  {/* Users Card */}
                  <div className="bg-bg-page border border-border/50 rounded-2xl p-6 flex flex-col justify-between group hover:border-success/50 motion-safe:transition-colors">
                     <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-card border border-border/50 rounded-xl group-hover:bg-success-bg group-hover:text-success motion-safe:transition-colors"><Users className="w-5 h-5"/></div>
                        <span className="text-xs font-bold text-secondary uppercase tracking-wider">Active Users</span>
                     </div>
                     <div className="space-y-1">
                        <div className="flex justify-between items-center"><span className="text-sm font-medium text-secondary">Students</span><span className="text-sm font-black text-primary">{selectedPG.occupiedBeds}</span></div>
                        <div className="flex justify-between items-center"><span className="text-sm font-medium text-secondary">Managers</span><span className="text-sm font-black text-primary">2</span></div>
                        <div className="flex justify-between items-center"><span className="text-sm font-medium text-secondary">Cooks</span><span className="text-sm font-black text-primary">3</span></div>
                     </div>
                  </div>

                  {/* Quick Modules */}
                  <div className="col-span-1 md:col-span-2 grid grid-cols-2 gap-4">
                     {['Subscription & Payments', 'Organization Documents', 'Mess & Inventory', 'Complaints / Support'].map((mod, i) => (
                        <button disabled type="button" title="Unavailable: verified service or workflow required" key={i} className="bg-bg-page border border-border/50 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:bg-card hover:border-theme-primary/50 motion-safe:transition-colors group">
                           <FileText className={`w-6 h-6 mb-2 ${i === 0 ? 'text-purple' : i === 1 ? 'text-warning' : i === 2 ? 'text-success' : 'text-danger'}`} />
                           <span className="text-xs font-bold text-primary group-hover:text-theme-primary motion-safe:transition-colors">{mod}</span>
                        </button>
                     ))}
                  </div>
               </div>

               {/* Dangerous Actions (If suspended/etc) */}
               {selectedPG.status === 'Suspended' && (
                  <div className="bg-danger/5 border border-danger/30 rounded-2xl p-6 mt-4 flex items-center justify-between">
                     <div>
                        <h4 className="font-bold text-danger flex items-center gap-2"><ShieldAlert className="w-5 h-5"/> Account Suspended</h4>
                        <p className="text-sm text-danger/80 font-medium mt-1">Reason: {selectedPG.suspendReason}. The owner and students cannot log into this PG.</p>
                     </div>
                     <div className="flex gap-3">
                        <button disabled type="button" title="Unavailable: verified service or workflow required" className="bg-card border border-border/50 text-primary px-4 py-2 rounded-xl text-sm font-bold shadow-sm">Contact Owner</button>
                        <button disabled type="button" title="Unavailable: verified service or workflow required" className="bg-success text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md">Unsuspend Now</button>
                     </div>
                  </div>
               )}

            </div>
         </div>
  );
}
