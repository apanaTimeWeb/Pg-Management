'use client';
import {useRouter} from 'next/navigation';
import {SUPERADMIN_PROPERTIES_ONBOARDING_ROUTES} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/config/superadmin_properties_onboarding.url_config';
import {SuperadminPropertiesOnboardingScreen} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/components/SuperadminPropertiesOnboardingScreen';
export function SuperadminPropertiesOnboardingMain(){const router=useRouter();return <SuperadminPropertiesOnboardingScreen onCancel={()=>router.push(SUPERADMIN_PROPERTIES_ONBOARDING_ROUTES.cancel)}/>;}
