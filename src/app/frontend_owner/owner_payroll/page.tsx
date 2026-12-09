import { redirect } from 'next/navigation';
import { OWNER_PAYROLL_DISBURSEMENTS_ROUTES as routes } from '@/app/frontend_owner/owner_payroll/payroll_disbursements/config/owner_payroll_disbursements.url_config';

export default function Page() { redirect(routes.page); }
