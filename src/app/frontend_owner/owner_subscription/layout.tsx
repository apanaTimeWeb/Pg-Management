import type { ReactNode } from 'react';

/** Preserve existing access paths; no new sidebar exposure pending security remediation. */
export default function Layout({ children }: { children: ReactNode }) { return children; }
