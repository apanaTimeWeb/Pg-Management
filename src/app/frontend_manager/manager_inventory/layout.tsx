import type { ReactNode } from 'react';

// Pure domain shell. Existing in-screen tabs retain local state and markup.
export default function ManagerInventoryDomainLayout({ children }: { children: ReactNode }) {
  return children;
}
