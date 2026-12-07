// RESPONSIBILITY: Verified superadmin_integrations navigation contract; no invented API routes.
export const SUPERADMIN_INTEGRATIONS_PROVIDERS_ROUTES = {
  "root": "/frontend_superadmin/superadmin_integrations",
  "screen": "/frontend_superadmin/superadmin_integrations/integrations_providers"
} as const;
export const SUPERADMIN_INTEGRATIONS_NAV_ROUTES = SUPERADMIN_INTEGRATIONS_PROVIDERS_ROUTES;
// Existing business services are mock/local adapters, not verified backend contracts.
export const SUPERADMIN_INTEGRATIONS_PROVIDERS_API = {} as const;

// Existing source tabs remain local views until standalone/contract qualification.
export const SUPERADMIN_INTEGRATIONS_PROVIDERS_VIEW_ROUTES = [
  {
    "tab": "payment",
    "label": "Payment gateways",
    "href": "/frontend_superadmin/superadmin_integrations/integrations_providers?view=workspace&tab=payment"
  },
  {
    "tab": "sms",
    "label": "SMS and WhatsApp",
    "href": "/frontend_superadmin/superadmin_integrations/integrations_providers?view=workspace&tab=sms"
  },
  {
    "tab": "biometric",
    "label": "Biometric devices",
    "href": "/frontend_superadmin/superadmin_integrations/integrations_providers?view=workspace&tab=biometric"
  },
  {
    "tab": "webhooks",
    "label": "Webhooks",
    "href": "/frontend_superadmin/superadmin_integrations/integrations_providers?view=workspace&tab=webhooks"
  }
] as const;
