import { redirect } from 'next/navigation';
import { OWNER_PROFILE_DETAILS_URLS } from '@/app/frontend_owner/owner_profile/profile_details/owner_profile_details_url_config';

export default function Page() {
  redirect(OWNER_PROFILE_DETAILS_URLS.page);
}
