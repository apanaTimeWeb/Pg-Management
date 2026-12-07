import {describe,expect,it} from 'vitest';
import {SuperadminIntegrationsProvidersViews} from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/constants/superadmin_integrations_providers_views.constants';
import {SUPERADMIN_INTEGRATIONS_PROVIDERS_VIEW_ROUTES} from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/config/superadmin_integrations_providers.url_config';
describe('source view identity',()=>{it('keeps the declared view IDs aligned with typed URL contracts',()=>{expect(SuperadminIntegrationsProvidersViews.map(v=>v.id)).toEqual(SUPERADMIN_INTEGRATIONS_PROVIDERS_VIEW_ROUTES.map(v=>v.tab));});});
