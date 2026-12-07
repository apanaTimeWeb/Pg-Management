'use client';
import {useState} from 'react';
import {SuperadminPropertiesOnboardingScreen} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/components/SuperadminPropertiesOnboardingScreen';
export function SuperadminPropertiesOnboardingHarness(){const [cancelled,setCancelled]=useState(false);return cancelled?<p role="status">Preview cancelled. No record created.</p>:<SuperadminPropertiesOnboardingScreen onCancel={()=>setCancelled(true)}/>;}
