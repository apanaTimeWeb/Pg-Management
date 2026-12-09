import { redirect } from 'next/navigation';
import { OWNER_VISITORS_REGISTER_URLS } from '@/app/frontend_owner/owner_visitors/visitors_register/config/owner_visitors_register.url_config';

export default function Page() {
  redirect(OWNER_VISITORS_REGISTER_URLS.page);
}
