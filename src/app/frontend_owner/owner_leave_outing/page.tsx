import { redirect } from 'next/navigation';
import { OWNER_LEAVE_OUTING_REQUESTS_URLS } from '@/app/frontend_owner/owner_leave_outing/leave_outing_requests/config/owner_leave_outing_requests.url_config';

export default function Page() {
  redirect(OWNER_LEAVE_OUTING_REQUESTS_URLS.page);
}
