import { notFound } from 'next/navigation';

/** No eligible default child in Batch 010. Never redirect to a staged route. */
export default function AdminDashboardPage(): never {
  notFound();
}
