import { redirect } from 'next/navigation';
import { OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';

/** Preserve legacy query parameters; the Team view is always selected. */
export default async function OwnerTeamPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const values = await searchParams;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (key === 'view' || value === undefined) continue;
    if (Array.isArray(value)) value.forEach(item => params.append(key, item));
    else params.set(key, value);
  }
  params.set('view', 'team');
  redirect(`${OWNER_STAFF_DIRECTORY_ROUTES.page}?${params.toString()}`);
}
