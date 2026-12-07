'use client';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { SuperadminPropertiesOnboardingStep, SuperadminPropertiesOnboardingOrganizationDraft } from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/types/superadmin_properties_onboarding.types';
import { superadminPropertiesOnboardingOrganizationSchema } from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/schemas/superadmin_properties_onboarding_organization.schemas';

export function useSuperadminPropertiesOnboardingDraft() {
  const [step, setStep] = useState<SuperadminPropertiesOnboardingStep>(1);
  const advancing = useRef(false);
  const form = useForm<SuperadminPropertiesOnboardingOrganizationDraft>({
    resolver: zodResolver(superadminPropertiesOnboardingOrganizationSchema),
    defaultValues: {name:'',code:'',license:'',address:'',city:'',state:''},
    shouldUnregister: false,
  });
  const draft = form.watch();
  const nameError = form.formState.errors.name?.message ?? null;
  const advance = () => setStep(previous => previous === step ? Math.min(6, previous + 1) as SuperadminPropertiesOnboardingStep : previous);
  function update(field: keyof SuperadminPropertiesOnboardingOrganizationDraft, value: string) {
    form.setValue(field, value, {shouldDirty:true});
    form.clearErrors(field);
  }
  async function next() {
    if (advancing.current) return;
    advancing.current = true;
    try {
      if (step === 1) { await form.handleSubmit(advance)(); return; }
      advance();
    } finally { advancing.current = false; }
  }
  function back() {
    if (advancing.current) return;
    form.clearErrors();
    setStep(previous => Math.max(1, previous - 1) as SuperadminPropertiesOnboardingStep);
  }
  return {step,draft,nameError,update,next,back,register:form.register,validating:form.formState.isSubmitting,dirty:form.formState.isDirty};
}
