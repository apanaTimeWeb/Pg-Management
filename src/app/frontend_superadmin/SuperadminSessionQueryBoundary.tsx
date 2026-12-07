// RESPONSIBILITY: Role-level presentation cache lifetime, not a server security boundary.
'use client';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider, useQueryClient } from '@tanstack/react-query';

function SuperadminSessionQueryProvider({ children }: { children: ReactNode }) {
  const parentClient = useQueryClient();
  const [client] = useState(() => new QueryClient({ defaultOptions: parentClient.getDefaultOptions() }));
  useEffect(() => () => { client.clear(); }, [client]);
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

// Identity change remounts both the cache and the role subtree. No root cache reuse.
export function SuperadminSessionQueryBoundary({ scope, children }: { scope: string; children: ReactNode }) {
  return <SuperadminSessionQueryProvider key={scope}>{children}</SuperadminSessionQueryProvider>;
}
