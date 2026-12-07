import { z } from 'zod';

// Existing SessionUser display shape only. A valid shape is NOT proof of authentication.
export const superadminLoginAuthenticationSessionSchema = z.object({
  id: z.string().min(1),
  role: z.enum(['superadmin', 'owner', 'manager', 'staff', 'student', 'parent', 'tenant']).transform(role => role === 'tenant' ? 'student' as const : role),
  name: z.string().min(1),
  email: z.string().min(1),
  ownerId: z.string().optional(),
  propertyId: z.string().optional(),
  linkedStudentId: z.string().optional(),
  mustChangePassword: z.boolean().optional(),
  assignedPropertyIds: z.array(z.string()).optional(),
});
