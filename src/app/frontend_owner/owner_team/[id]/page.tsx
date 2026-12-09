import { redirect } from 'next/navigation';
import { OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';

/** Preserve the existing dynamic route and any incoming query parameters. */
export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id } = await params;
  const values = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else query.set(key, value);
  }
  const target = OWNER_STAFF_DIRECTORY_ROUTES.details(id);
  redirect(query.size ? `${target}?${query.toString()}` : target);
}
