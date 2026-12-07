import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuperadminFeatureFlagsControlsTable } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/components/SuperadminFeatureFlagsControlsTable';
describe('unverified owner entitlement states',()=>{it('renders unavailable instead of a random checked state',()=>{const onToggle=vi.fn();render(<SuperadminFeatureFlagsControlsTable owners={[{id:'demo',businessName:'Demo PG',planId:'p1'}]} availableFeatures={['payment_gateway']} onToggle={onToggle}/>);expect(screen.getByLabelText('Demo PG: payment gateway entitlement unavailable')).toBeTruthy();expect(screen.queryByRole('checkbox')).toBeNull();expect(onToggle).not.toHaveBeenCalled();});});
