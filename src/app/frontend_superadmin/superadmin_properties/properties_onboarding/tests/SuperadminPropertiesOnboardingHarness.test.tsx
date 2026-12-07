import {describe,expect,it} from 'vitest';
import {render,screen,fireEvent,within} from '@testing-library/react';
import {SuperadminPropertiesOnboardingHarness} from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/tests/harness/SuperadminPropertiesOnboardingHarness';
describe('onboarding isolated preview',()=>{it('cancels without creating a property',()=>{render(<SuperadminPropertiesOnboardingHarness/>);fireEvent.click(screen.getByRole('button',{name:'Cancel'}));expect(screen.getByText('Preview cancelled. No record created.')).toBeTruthy();});it('requires the existing PG name before advancing',async()=>{render(<SuperadminPropertiesOnboardingHarness/>);fireEvent.click(screen.getByRole('button',{name:'Next Step'}));expect((await screen.findByRole('alert')).textContent).toBe('Enter the PG name.');fireEvent.change(screen.getByLabelText(/PG Name/),{target:{value:'Demo PG'}});fireEvent.click(screen.getByRole('button',{name:'Next Step'}));expect(await screen.findByText(/Step 2 is unavailable/)).toBeTruthy();});it('keeps incomplete steps and final write actions visibly unavailable',async()=>{render(<SuperadminPropertiesOnboardingHarness/>);fireEvent.change(screen.getByLabelText(/PG Name/),{target:{value:'Demo PG'}});fireEvent.click(screen.getByRole('button',{name:'Next Step'}));expect(await screen.findByText(/Step 2 is unavailable/)).toBeTruthy();for(let i=2;i<=5;i++)fireEvent.click(screen.getByRole('button',{name:'Next Step'}));expect(screen.getByText('Final review preview — not ready for activation')).toBeTruthy();expect((screen.getByRole('button',{name:'Save Draft'}) as HTMLButtonElement).disabled).toBe(true);expect((screen.getByRole('button',{name:'Activate PG Now'}) as HTMLButtonElement).disabled).toBe(true);expect(screen.getByText('Demo PG')).toBeTruthy();});});

it('retains dirty organization values unless the user explicitly discards them',()=>{
  render(<SuperadminPropertiesOnboardingHarness/>);
  const name=screen.getByLabelText(/PG Name/);
  fireEvent.change(name,{target:{value:'Unsaved PG'}});
  fireEvent.click(screen.getByRole('button',{name:'Cancel'}));
  const dialog=screen.getByRole('dialog',{name:'Discard organization draft?'});
  fireEvent.click(within(dialog).getByRole('button',{name:'Keep editing'}));
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(name).toHaveProperty('value','Unsaved PG');
  fireEvent.click(screen.getByRole('button',{name:'Cancel'}));
  fireEvent.click(within(screen.getByRole('dialog',{name:'Discard organization draft?'})).getByRole('button',{name:'Discard draft'}));
  expect(screen.getByText('Preview cancelled. No record created.')).toBeTruthy();
});
