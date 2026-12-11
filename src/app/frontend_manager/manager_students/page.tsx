import { redirect } from 'next/navigation';
import { MANAGER_STUDENTS_DIRECTORY_ROUTES } from '@/app/frontend_manager/manager_students/students_directory/config/manager_students_directory.url_config';
export default async function ManagerStudentsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  redirect(MANAGER_STUDENTS_DIRECTORY_ROUTES.page + (query.size ? '?' + query.toString() : ''));
}
