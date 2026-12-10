import { redirect } from 'next/navigation';
import { OWNER_DOCUMENTS_ROUTES } from './owner_documents_url_config';

/** Default to the existing directory while forwarding all query values, including repeated keys. */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach((entry) => params.append(key, entry));
    else if (value !== undefined) params.append(key, value);
  }
  const query = params.toString();
  redirect(OWNER_DOCUMENTS_ROUTES.directory + (query ? '?' + query : ''));
}
