import { redirect } from 'next/navigation';
import { OWNER_CHECKIN_CHECKOUT_RECORDS_ROUTES as routes } from '@/app/frontend_owner/owner_checkin_checkout/checkin_checkout_records/config/owner_checkin_checkout_records.url_config';
export default function Page() { redirect(routes.page); }
