import { redirect } from 'next/navigation';
import { OWNER_CRM_ENQUIRIES_URLS as routes } from '@/app/frontend_owner/owner_crm/crm_enquiries/config/owner_crm_enquiries.url_config';
export default function Page() { redirect(routes.page); }
