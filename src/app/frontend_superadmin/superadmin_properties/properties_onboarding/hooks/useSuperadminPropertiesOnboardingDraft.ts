'use client';
import { useState } from 'react';
import type { SuperadminPropertiesOnboardingStep, SuperadminPropertiesOnboardingOrganizationDraft } from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/types/SuperadminPropertiesOnboarding.types';
import { superadminPropertiesOnboardingOrganizationSchema } from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/schemas/superadmin_properties_onboarding_organization.schemas';

export function useSuperadminPropertiesOnboardingDraft() {
  const [step, setStep] = useState<SuperadminPropertiesOnboardingStep>(1);
  const [draft, setDraft] = useState<SuperadminPropertiesOnboardingOrganizationDraft>({name:'',code:'',license:'',address:'',city:'',state:''});
  const [nameError, setNameError] = useState<string | null>(null);
  function update(field: keyof SuperadminPropertiesOnboardingOrganizationDraft, value: string) {
    setDraft(previous => ({...previous,[field]:value}));
    if (field === 'name') setNameError(null);
  }
  function next() {
    if (step === 1 && !superadminPropertiesOnboardingOrganizationSchema.safeParse(draft).success) {
      setNameError('Enter the PG name.');
      return;
    }
    setNameError(null);
    setStep(previous => Math.min(6, previous + 1) as SuperadminPropertiesOnboardingStep);
  }
  function back() { setNameError(null); setStep(previous => Math.max(1, previous - 1) as SuperadminPropertiesOnboardingStep); }
  return { step, draft, nameError, update, next, back };
}
