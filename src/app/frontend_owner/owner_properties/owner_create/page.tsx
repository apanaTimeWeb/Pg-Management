import { redirect } from 'next/navigation';
import { OWNER_PROPERTIES_DIRECTORY_URLS as routes } from '@/app/frontend_owner/owner_properties/properties_directory/config/owner_properties_directory.url_config';
export default function Page() { redirect(routes.create); }
