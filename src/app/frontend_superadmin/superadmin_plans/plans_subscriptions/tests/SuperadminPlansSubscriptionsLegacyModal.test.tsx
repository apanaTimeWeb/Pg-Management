import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { SuperadminPlansSubscriptionsEditModal } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/components/SuperadminPlansSubscriptionsEditModal';
import { MOCK_PLANS } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/mocks/superadmin_plans_subscriptions_mock_plans';
describe('legacy plan form',()=>{it('rejects a blank numeric limit and submits a validated draft',async()=>{const plan=MOCK_PLANS[0];if(!plan)throw new Error('Missing source fixture');const onSave=vi.fn();render(<SuperadminPlansSubscriptionsEditModal editPlan={plan} setEditPlan={vi.fn()} onSave={onSave}/>);fireEvent.change(screen.getByLabelText('Beds'),{target:{value:''}});fireEvent.click(screen.getByRole('button',{name:'Save Plan'}));expect(await screen.findByRole('alert')).toBeTruthy();expect(onSave).not.toHaveBeenCalled();fireEvent.change(screen.getByLabelText('Beds'),{target:{value:'42'}});fireEvent.click(screen.getByRole('button',{name:'Save Plan'}));await waitFor(()=>expect(onSave).toHaveBeenCalledWith(expect.objectContaining({maxBeds:42}),expect.anything()));});});

it('requires confirmation before discarding dirty plan limits',()=>{
  const plan=MOCK_PLANS[0];if(!plan)throw new Error('Missing fixture');const close=vi.fn();
  render(<SuperadminPlansSubscriptionsEditModal editPlan={plan} setEditPlan={close} onSave={vi.fn()}/>);
  fireEvent.change(screen.getByLabelText('Beds'),{target:{value:String(plan.maxBeds+1)}});
  fireEvent.click(screen.getByRole('button',{name:'Cancel'}));
  expect(screen.getByText('Discard unsaved changes?')).toBeTruthy();expect(close).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button',{name:'Keep editing'}));
  expect(screen.getByLabelText('Beds')).toHaveProperty('valueAsNumber',plan.maxBeds+1);
  fireEvent.click(screen.getByRole('button',{name:'Close plan editor'}));
  fireEvent.click(screen.getByRole('button',{name:'Discard changes'}));expect(close).toHaveBeenCalledWith(null);
});
