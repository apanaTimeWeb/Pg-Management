import type { ReactNode } from 'react';

/** Single-leaf domain shell; retain the existing pass-through presentation. */
export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
