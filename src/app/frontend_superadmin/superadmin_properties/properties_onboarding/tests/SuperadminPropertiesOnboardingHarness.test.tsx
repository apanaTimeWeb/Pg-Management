import {describe,expect,it} from 'vitest';
import {render,screen,fireEvent} from '@testing-library/react';
import {SuperadminPropertiesOnboardingHarness} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/tests/harness/SuperadminPropertiesOnboardingHarness';
describe('onboarding isolated preview',()=>{it('cancels without creating a property',()=>{render(<SuperadminPropertiesOnboardingHarness/>);fireEvent.click(screen.getByRole('button',{name:'Cancel'}));expect(screen.getByText('Preview cancelled. No record created.')).toBeTruthy();});});
