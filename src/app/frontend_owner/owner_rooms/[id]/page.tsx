import { redirect } from 'next/navigation';
import { OWNER_ROOMS_DIRECTORY_URLS as routes } from '@/app/frontend_owner/owner_rooms/rooms_directory/config/owner_rooms_directory.url_config';
export default async function Page({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; redirect(routes.detail(id)); }
