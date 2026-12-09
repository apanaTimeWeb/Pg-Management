import { redirect } from 'next/navigation';
import { OWNER_STUDENTS_DIRECTORY_URLS as routes } from '@/app/frontend_owner/owner_students/students_directory/config/owner_students_directory.url_config';
export default function Page() { redirect(routes.page); }
