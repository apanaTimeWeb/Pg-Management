import { redirect } from 'next/navigation';
import { OWNER_AUDIT_LOGS_URLS } from '@/app/frontend_owner/owner_audit/audit_logs/owner_audit_logs_url_config';

export default function Page() {
  redirect(OWNER_AUDIT_LOGS_URLS.page);
}
