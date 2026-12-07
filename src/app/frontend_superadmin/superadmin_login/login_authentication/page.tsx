import { SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/config/superadmin_dashboard_overview.url_config';
import {SuperadminLoginAuthenticationMain} from '@/app/frontend_superadmin/superadmin_login/login_authentication/components/SuperadminLoginAuthenticationMain';
export default function SuperadminLoginAuthenticationPage(){return <SuperadminLoginAuthenticationMain navigation={{dashboardHref: SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES.screen}}/>;}
