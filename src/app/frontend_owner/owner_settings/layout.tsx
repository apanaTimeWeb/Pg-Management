import type { ReactNode } from 'react';

/** Pure domain shell; preserve both existing screens without adding shared UI or navigation. */
export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
