'use client';

import type { ReactNode } from 'react';
import { OwnerAuthRequireOwner } from '@/app/frontend_owner/owner_auth/owner_auth_components/OwnerAuthRequireOwner';

/** Temporary legacy composition adapter; remove only after all consumers are reconciled. */
export function OwnerRequireOwner({ children }: { children: ReactNode }) {
  return <OwnerAuthRequireOwner>{children}</OwnerAuthRequireOwner>;
}
