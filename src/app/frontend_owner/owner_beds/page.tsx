import { redirect } from 'next/navigation';
import { OWNER_BEDS_DIRECTORY_URLS } from '@/app/frontend_owner/owner_beds/beds_directory/config/owner_beds_directory.url_config';
export default function Page() { redirect(OWNER_BEDS_DIRECTORY_URLS.page); }
