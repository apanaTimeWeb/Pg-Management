import { redirect } from 'next/navigation';
import { OWNER_SECURITY_DEPOSIT_RECORDS_URLS } from '@/app/frontend_owner/owner_security_deposit/security_deposit_records/config/owner_security_deposit_records.url_config';

export default function Page() {
  redirect(OWNER_SECURITY_DEPOSIT_RECORDS_URLS.page);
}
