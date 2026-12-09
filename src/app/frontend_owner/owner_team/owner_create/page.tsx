import { redirect } from 'next/navigation';
import { OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';

/** Preserve the existing create entry point and incoming query parameters. */
export default async function CreateTeamMemberPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const values = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else query.set(key, value);
  }
  const target = OWNER_STAFF_DIRECTORY_ROUTES.create;
  redirect(query.size ? `${target}?${query.toString()}` : target);
}
