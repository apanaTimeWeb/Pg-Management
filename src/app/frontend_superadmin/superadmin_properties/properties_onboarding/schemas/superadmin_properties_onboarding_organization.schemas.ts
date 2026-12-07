import { z } from 'zod';

// Only PG Name is marked required in the existing organization form.
// No backend length, identifier, license or account-provisioning rule is inferred.
export const superadminPropertiesOnboardingOrganizationSchema = z.object({
  name: z.string().trim().min(1, 'Enter the PG name.'),
  code: z.string(),
  license: z.string(),
  address: z.string(),
  city: z.string(),
  state: z.string(),
});
