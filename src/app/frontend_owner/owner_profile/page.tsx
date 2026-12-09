import { redirect } from 'next/navigation';
import { OWNER_PROFILE_DETAILS_URLS } from '@/app/frontend_owner/owner_profile/profile_details/config/owner_profile_details.url_config';

export default function Page() {
  redirect(OWNER_PROFILE_DETAILS_URLS.page);
}
