'use client';
import { CheckCircle } from 'lucide-react';
import type {SuperadminPropertiesOnboardingStep} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/types/superadmin_properties_onboarding.types';
export function SuperadminPropertiesOnboardingStepper({formStep}:{formStep:SuperadminPropertiesOnboardingStep}){return (<div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 relative mt-2" role="list" aria-label="Onboarding preview steps">
           <div className="hidden lg:block absolute top-[15px] left-[50px] right-[50px] h-0.5 bg-border -z-10"></div>
           {[
             { num: 1, title: 'Organization Info' },
             { num: 2, title: 'Business Details' },
             { num: 3, title: 'Owner Account' },
             { num: 4, title: 'Subscription & Plan' },
             { num: 5, title: 'Documents Upload' },
             { num: 6, title: 'Final Review' },
           ].map((s) => (
              <div key={s.num} role="listitem" aria-current={formStep === s.num ? "step" : undefined} className="flex flex-col items-center gap-2 relative z-10 min-w-0">
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm bg-card ${
                   formStep > s.num && s.num === 1 ? 'bg-success-bg text-success' : 
                   formStep === s.num ? 'bg-primary-subtle text-text-primary ring-2 ring-border-focus' : 'bg-page border border-border text-text-secondary'
                 }`}>
                    {formStep > s.num && s.num === 1 ? <CheckCircle className="w-4 h-4"/> : s.num}
                 </div>
                 <span className={`font-bold text-xs text-center leading-tight ${formStep === s.num ? 'text-primary' : 'text-text-secondary'}`}>{s.title}{s.num > 1 && s.num < 6 && <span className="block text-text-secondary">Unavailable</span>}</span>
              </div>
           ))}
         </div>);}
