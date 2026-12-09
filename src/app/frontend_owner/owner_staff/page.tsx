import { redirect } from 'next/navigation';
import { OWNER_STAFF_DIRECTORY_ROUTES as routes } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';

export default function Page() { redirect(routes.all); }
