'use client';
import { useId } from 'react';
import { Plus, ChevronRight, Package, ArrowRightLeft, AlertTriangle } from 'lucide-react';
import {SuperadminPropertiesOnboardingStepper} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/components/SuperadminPropertiesOnboardingStepper';
import {SuperadminPropertiesOnboardingOrganizationForm} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/components/SuperadminPropertiesOnboardingOrganizationForm';
import {useSuperadminPropertiesOnboardingDraft} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/hooks/useSuperadminPropertiesOnboardingDraft';
import type { SuperadminPropertiesOnboardingHostInput } from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/contracts/host-stubs';
export function SuperadminPropertiesOnboardingScreen({onCancel}:SuperadminPropertiesOnboardingHostInput){const {step:formStep,draft,nameError,next,back,register,validating}=useSuperadminPropertiesOnboardingDraft();const formId=useId();return <section className="space-y-4"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing onboarding preview: only organization fields are implemented in source. Steps 2–5 and persistence are incomplete; activation and saving are unavailable.</p>   <div className="bg-card border border-border rounded-3xl shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden p-4 md:p-8 flex flex-col min-h-[480px]">
      <h2 className="text-xl font-black text-text-primary mb-8 border-b border-border pb-4 flex flex-wrap gap-3 items-center justify-between relative z-10">
         <span className="flex items-center gap-2"><Plus className="w-6 h-6 text-success" /> New PG Onboarding Form</span>
         <button type="button" onClick={onCancel} className="text-sm text-text-secondary hover:text-text-primary motion-safe:transition-colors font-bold focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Cancel</button>
      </h2>

      <div className="flex-1 flex flex-col gap-8">
         <SuperadminPropertiesOnboardingStepper formStep={formStep}/>
{/* Form Area */}
         <div className="flex-1 bg-page border border-border rounded-2xl p-4 md:p-8 flex flex-col">
            <div className="flex-1 min-w-0 space-y-6">
{formStep === 1 && <SuperadminPropertiesOnboardingOrganizationForm draft={draft} nameError={nameError} register={register} onNext={next} formId={formId}/>}
              {/* Only mapping Step 1 visually to show the structure for brevity, logic allows up to 6 */}
              {formStep > 1 && formStep < 6 && (
                 <div className="flex flex-col items-center justify-center min-h-40 text-text-secondary gap-4 text-center">
                    <Package className="w-16 h-16" />
                    <p className="font-bold">Step {formStep} is unavailable: no verified field or service contract exists. Continue to inspect the review preview; this does not complete the missing step.</p>
                 </div>
              )}
              {formStep === 6 && (
                 <div className="flex flex-col items-center justify-center h-full gap-6">
                    <AlertTriangle className="w-20 h-20 text-warning" aria-hidden="true" />
                    <h3 className="text-2xl font-black text-text-primary">Final review preview — not ready for activation</h3>
                    
                    <div className="bg-card border border-border p-6 rounded-2xl w-full max-w-md">
                       <h4 className="font-semibold text-text-primary mb-2">Organization draft (not saved)</h4>
                       <dl className="text-sm space-y-2 mb-4 break-words">{Object.entries(draft).map(([field,value]) => <div key={field}><dt className="text-text-secondary capitalize">{field}</dt><dd className="text-text-primary">{value.trim() || "Not entered"}</dd></div>)}</dl>
                       <p role="status" className="text-sm text-text-secondary mb-4">Steps 2–5 are not completed; saving and activation remain unavailable.</p>
                       <div className="flex items-center gap-2 text-sm font-bold text-text-secondary mb-3"><AlertTriangle className="w-4 h-4 text-warning"/> System Flow</div>
                       <ul className="text-sm font-medium text-text-primary space-y-2">
                          <li className="flex items-center gap-2"><ArrowRightLeft className="w-4 h-4 text-text-primary"/> Save as Draft or Submit</li>
                          <li className="flex items-center gap-2"><ArrowRightLeft className="w-4 h-4 text-text-primary"/> Owner account activation requires a verified service</li>
                          <li className="flex items-center gap-2"><ArrowRightLeft className="w-4 h-4 text-text-primary"/> Welcome notification requires a verified service</li>
                       </ul>
                    </div>
                 </div>
              )}
            </div>
            
            <div className="pt-6 border-t border-border flex flex-wrap gap-3 justify-between mt-auto">
               <button type="button" onClick={back} disabled={formStep === 1 || validating} className="px-6 py-2.5 rounded-xl font-bold bg-card border border-border text-text-primary disabled:opacity-50 hover:bg-page motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Back</button>
               {formStep < 6 ? (
                  <button type={formStep===1?"submit":"button"} form={formStep===1?formId:undefined} disabled={validating} onClick={formStep===1?undefined:()=>{void next();}} className="px-6 py-2.5 rounded-xl font-bold bg-primary-subtle text-text-primary border border-border hover:bg-overlay shadow-md motion-safe:transition-colors flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Next Step <ChevronRight className="w-4 h-4"/></button>
               ) : (
                  <div className="flex gap-3">
                     <button type="button" disabled title="Unavailable: onboarding contract missing" className="px-6 py-2.5 rounded-xl font-bold bg-card border border-border text-text-primary hover:bg-page motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Save Draft</button>
                     <button type="button" disabled title="Unavailable: onboarding contract missing" className="px-6 py-2.5 rounded-xl font-bold bg-success-bg border border-success text-text-primary shadow-md motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Activate PG Now</button>
                  </div>
               )}
            </div>
         </div>
      </div>
   </div></section>;}
