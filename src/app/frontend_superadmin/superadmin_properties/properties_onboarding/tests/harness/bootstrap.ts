import {createElement} from 'react';
import {createRoot} from 'react-dom/client';
import {SuperadminPropertiesOnboardingHarness} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/tests/harness/SuperadminPropertiesOnboardingHarness';
export function mountSuperadminPropertiesOnboardingHarness(container:HTMLElement){const root=createRoot(container);root.render(createElement(SuperadminPropertiesOnboardingHarness));return()=>root.unmount();}
