import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';

/**
 * Domain routing boundary only. The sole Overview child remains unqualified
 * and unavailable. Do not mount children or a live secondary navigation tab.
 * Activation requires the separately approved host/security integration gate.
 * See admin_dashboard_features.md for the exact navigation contract.
 */
export default function AdminDashboardLayout(_props: { children: ReactNode }): never {
  notFound();
}
