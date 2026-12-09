import { redirect } from 'next/navigation';
import { OWNER_BILLING_RENT_ROUTES as routes } from '@/app/frontend_owner/owner_billing/billing_rent/config/owner_billing_rent.url_config';

export default function Page() { redirect(routes.rent); }
