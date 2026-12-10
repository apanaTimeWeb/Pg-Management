import type { ReactNode } from 'react';

/** Single-leaf navigation-only shell; retain the original pass-through presentation. */
export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
