import { z } from 'zod';

// Existing demonstration form constraints only; not a server credential policy.
export const superadminLoginAuthenticationCredentialsSchema = z.object({
  email: z.string().email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter your demonstration password.'),
});
export type SuperadminLoginAuthenticationCredentials = z.infer<typeof superadminLoginAuthenticationCredentialsSchema>;
