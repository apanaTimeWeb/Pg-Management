import { redirect } from 'next/navigation';
import { OWNER_ADMISSIONS_APPLICATIONS_URLS as routes } from '@/app/frontend_owner/owner_admissions/admissions_applications/config/owner_admissions_applications.url_config';
export default function Page() { redirect(routes.page); }
