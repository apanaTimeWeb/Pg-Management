import {describe,expect,it} from 'vitest';
import {SuperadminAffiliatesPartnersViews} from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/constants/superadmin_affiliates_partners_views.constants';
import {SUPERADMIN_AFFILIATES_PARTNERS_VIEW_ROUTES} from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/config/superadmin_affiliates_partners.url_config';
describe('source view identity',()=>{it('keeps the declared view IDs aligned with typed URL contracts',()=>{expect(SuperadminAffiliatesPartnersViews.map(v=>v.id)).toEqual(SUPERADMIN_AFFILIATES_PARTNERS_VIEW_ROUTES.map(v=>v.tab));});});
