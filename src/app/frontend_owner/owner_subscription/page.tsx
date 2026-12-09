import { redirect } from 'next/navigation';
import { OWNER_SUBSCRIPTION_PLANS_ROUTES as routes } from '@/app/frontend_owner/owner_subscription/subscription_plans/config/owner_subscription_plans.url_config';

export default function Page() { redirect(routes.page); }
