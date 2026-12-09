import { redirect } from 'next/navigation';
import { OWNER_VENDORS_DIRECTORY_ROUTES as routes } from '@/app/frontend_owner/owner_vendors/vendors_directory/config/owner_vendors_directory.url_config';

export default function Page() { redirect(routes.page); }
