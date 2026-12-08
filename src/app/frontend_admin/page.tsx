import { notFound } from 'next/navigation';

/** No verified default route exists. No redirects into unfinished routes. */
export default function AdminPage(): never {
  notFound();
}
