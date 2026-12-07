'use client';
import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';

// Read-only presentation identity injected by the role host. Not an authorization contract.
export type SuperadminProfileIdentity = { name?: string; email?: string } | null;
const IdentityContext = createContext<SuperadminProfileIdentity>(null);
export function SuperadminProfileIdentityProvider({ identity, children }: { identity: SuperadminProfileIdentity; children: ReactNode }) {
  return <IdentityContext.Provider value={identity}>{children}</IdentityContext.Provider>;
}
export function useSuperadminProfileIdentity(): SuperadminProfileIdentity {
  return useContext(IdentityContext);
}
