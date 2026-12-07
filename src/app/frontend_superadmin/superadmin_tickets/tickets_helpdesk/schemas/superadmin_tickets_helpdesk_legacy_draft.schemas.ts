import { z } from 'zod';
// Source form required markers and the declared legacy ticket priority union.
export const superadminTicketsHelpdeskLegacyDraftSchema = z.object({ownerId:z.string().trim().min(1),title:z.string().trim().min(1),description:z.string().trim().min(1),priority:z.enum(['Low','Medium','High'])});
