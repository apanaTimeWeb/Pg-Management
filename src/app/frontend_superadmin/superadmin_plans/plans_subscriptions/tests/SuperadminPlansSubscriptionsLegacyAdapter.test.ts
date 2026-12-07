import { describe, expect, it, vi } from 'vitest';
import { plansApi } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/api/superadmin_plans_subscriptions.api';
import { db } from '@/lib/storage/db';

describe('legacy plan adapter integrity', () => {
  it('does not record successful audit entries when an update target is missing', () => {
    const update = vi.spyOn(db, 'update').mockReturnValue(null);
    const insert = vi.spyOn(db, 'insert');
    try { expect(() => plansApi.updatePlan('missing',{price:999})).toThrow('Plan not found.'); expect(insert).not.toHaveBeenCalled(); }
    finally { update.mockRestore(); insert.mockRestore(); }
  });
});
