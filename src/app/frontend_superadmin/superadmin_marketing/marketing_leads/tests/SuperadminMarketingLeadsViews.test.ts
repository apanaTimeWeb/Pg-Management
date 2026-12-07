import {describe,expect,it} from 'vitest';
import {SuperadminMarketingLeadsViews} from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/constants/superadmin_marketing_leads_views.constants';
import {SUPERADMIN_MARKETING_LEADS_VIEW_ROUTES} from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/config/superadmin_marketing_leads.url_config';
describe('source view identity',()=>{it('keeps the declared view IDs aligned with typed URL contracts',()=>{expect(SuperadminMarketingLeadsViews.map(v=>v.id)).toEqual(SUPERADMIN_MARKETING_LEADS_VIEW_ROUTES.map(v=>v.tab));});});
