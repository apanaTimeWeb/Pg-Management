import { z } from 'zod';

// Derived from the existing required markers, 2–4 character code hint, and local status type.
export const superadminMasterDataCatalogDraftSchema = z.object({
  name: z.string().trim().min(1, 'Enter a name.'),
  code: z.string().trim().toUpperCase().min(2, 'Enter at least 2 characters.').max(4, 'Enter no more than 4 characters.'),
  status: z.enum(['Active', 'Inactive']),
});
