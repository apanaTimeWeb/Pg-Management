import { redirect } from 'next/navigation';
import { OWNER_STUDENTS_DIRECTORY_URLS as routes } from '@/app/frontend_owner/owner_students/students_directory/config/owner_students_directory.url_config';
export default async function Page({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; redirect(routes.detail(id)); }
