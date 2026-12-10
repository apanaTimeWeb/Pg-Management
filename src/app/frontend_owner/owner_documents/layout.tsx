import type { ReactNode } from 'react';

/** Single-leaf domain shell. The role layout supplies navigation; no duplicate tab or business state. */
export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
