'use client';
import { Plus, CheckCircle, ChevronRight, Package, ArrowRightLeft, AlertTriangle } from 'lucide-react';
import {useRouter} from 'next/navigation';
import {SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/config/superadmin_properties_portfolio.url_config';
import {SuperadminPropertiesOnboardingStepper} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/components/SuperadminPropertiesOnboardingStepper';
import {SuperadminPropertiesOnboardingOrganizationForm} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/components/SuperadminPropertiesOnboardingOrganizationForm';
import {useSuperadminPropertiesOnboardingDraft} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/hooks/useSuperadminPropertiesOnboardingDraft';
export function SuperadminPropertiesOnboardingScreen(){const router=useRouter();const {step:formStep,draft,update,next,back}=useSuperadminPropertiesOnboardingDraft();const cancel=()=>router.push(SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES.screen);return <section className="space-y-4"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing onboarding preview: only organization fields are implemented in source. Steps 2–5 and persistence are incomplete; activation and saving are unavailable.</p>   <div className="bg-card border border-border/50 rounded-3xl shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-hidden p-8 flex flex-col h-[800px]">
      <h2 className="text-xl font-black text-primary mb-8 border-b border-border/50 pb-4 flex items-center justify-between relative z-10">
         <span className="flex items-center gap-2"><Plus className="w-6 h-6 text-success" /> New PG Onboarding Form</span>
         <button onClick={cancel} className="text-sm text-secondary hover:text-primary transition-colors font-bold">Cancel</button>
      </h2>

      <div className="flex-1 flex flex-col gap-8">
         <SuperadminPropertiesOnboardingStepper formStep={formStep}/>
{/* Form Area */}
         <div className="flex-1 bg-bg-page/50 border border-border/50 rounded-2xl p-8 flex flex-col">
            <div className="flex-1 overflow-auto pr-4 space-y-6">
{formStep === 1 && <SuperadminPropertiesOnboardingOrganizationForm draft={draft} onChange={update}/>}
              {/* Only mapping Step 1 visually to show the structure for brevity, logic allows up to 6 */}
              {formStep > 1 && formStep < 6 && (
                 <div className="flex flex-col items-center justify-center h-full text-secondary gap-4 opacity-50">
                    <Package className="w-16 h-16" />
                    <p className="font-bold">Form elements for Step {formStep} will appear here.</p>
                 </div>
              )}
              {formStep === 6 && (
                 <div className="flex flex-col items-center justify-center h-full gap-6">
                    <CheckCircle className="w-20 h-20 text-success" />
                    <h3 className="text-2xl font-black text-primary">Final review preview — not ready for activation</h3>
                    
                    <div className="bg-card border border-border/50 p-6 rounded-2xl w-full max-w-md">
                       <div className="flex items-center gap-2 text-sm font-bold text-secondary mb-3"><AlertTriangle className="w-4 h-4 text-warning"/> System Flow</div>
                       <ul className="text-sm font-medium text-primary space-y-2">
                          <li className="flex items-center gap-2"><ArrowRightLeft className="w-4 h-4 text-theme-primary"/> Save as Draft or Submit</li>
                          <li className="flex items-center gap-2"><ArrowRightLeft className="w-4 h-4 text-theme-primary"/> Owner account activation requires a verified service</li>
                          <li className="flex items-center gap-2"><ArrowRightLeft className="w-4 h-4 text-theme-primary"/> Welcome notification requires a verified service</li>
                       </ul>
                    </div>
                 </div>
              )}
            </div>
            
            <div className="pt-6 border-t border-border/50 flex justify-between mt-auto">
               <button onClick={back} disabled={formStep === 1} className="px-6 py-2.5 rounded-xl font-bold bg-card border border-border/50 text-primary disabled:opacity-50 hover:bg-bg-page transition-colors">Back</button>
               {formStep < 6 ? (
                  <button onClick={next} className="px-6 py-2.5 rounded-xl font-bold bg-theme-primary text-white hover:bg-theme-primary-hover shadow-md transition-colors flex items-center gap-2">Next Step <ChevronRight className="w-4 h-4"/></button>
               ) : (
                  <div className="flex gap-3">
                     <button disabled title="Unavailable: onboarding contract missing" className="px-6 py-2.5 rounded-xl font-bold bg-card border border-border/50 text-primary hover:bg-bg-page transition-colors">Save Draft</button>
                     <button disabled title="Unavailable: onboarding contract missing" className="px-6 py-2.5 rounded-xl font-bold bg-success text-white hover:bg-success/90 shadow-md transition-colors">Activate PG Now</button>
                  </div>
               )}
            </div>
         </div>
      </div>
   </div></section>;}
