import { z } from 'zod';

// Source field types only. This is not authentication, authorization or audit retention policy.
const requiredText = z.string().refine(value => value.trim().length > 0);

export const superadminAuditLogsLegacyWriteSchema = z.object({
  actorId: requiredText,
  actorRole: z.enum(['superadmin', 'owner', 'manager', 'staff', 'student', 'parent']),
  action: requiredText,
  entity: requiredText,
  entityId: requiredText,
  meta: z.unknown().optional(),
});
