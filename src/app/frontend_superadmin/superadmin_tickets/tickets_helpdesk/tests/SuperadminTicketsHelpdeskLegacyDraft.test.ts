import { describe, expect, it } from 'vitest';
import { superadminTicketsHelpdeskLegacyDraftSchema as schema } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/schemas/superadmin_tickets_helpdesk_legacy_draft.schemas';

describe('existing local draft constraints', () => {
  it('accepts source-valid fields and rejects invalid input', () => {
    const valid={ownerId:'demo',title:' Demo ',description:'Description',priority:'Medium'};
    expect(schema.parse(valid).title).toBe('Demo');
    expect(schema.safeParse({...valid,title:'  '}).success).toBe(false);
    expect(schema.safeParse({...valid,priority:'unknown'}).success).toBe(false);
  });
});
