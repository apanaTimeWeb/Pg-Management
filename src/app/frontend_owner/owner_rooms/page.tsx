import { redirect } from 'next/navigation';
import { OWNER_ROOMS_DIRECTORY_URLS as routes } from '@/app/frontend_owner/owner_rooms/rooms_directory/config/owner_rooms_directory.url_config';
export default function Page() { redirect(routes.page); }
