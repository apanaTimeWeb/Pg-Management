import { describe, expect, it } from 'vitest';
import { superadminPlansSubscriptionsLegacyDraftSchema as schema } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/schemas/superadmin_plans_subscriptions_legacy_draft.schemas';

describe('existing local draft constraints', () => {
  it('accepts source-valid fields and rejects invalid input', () => {
    const valid={price:0,maxProperties:1,maxBeds:1,maxStaff:1};
    expect(schema.safeParse(valid).success).toBe(true);
    expect(schema.safeParse({...valid,maxBeds:0}).success).toBe(false);
    expect(schema.safeParse({...valid,price:-1}).success).toBe(false);
  });
});
