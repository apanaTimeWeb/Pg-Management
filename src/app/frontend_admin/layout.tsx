import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';

export const metadata: Metadata = { title: 'SmartPG Admin', robots: { index: false, follow: false } };

/** Batch 006 security boundary. No trusted server session contract exists yet.
 * Never render children, invoke legacy auth, or expose a preview bypass.
 * Reopen only in an explicitly approved host/security integration batch.
 */
export default function AdminLayout(_props: { children: ReactNode }): never {
  notFound();
}
