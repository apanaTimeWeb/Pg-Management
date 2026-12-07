// Source-backed view identities, not backend entitlements.
import { CreditCard, MessageSquare, Database, Server } from 'lucide-react';
export const SuperadminIntegrationsProvidersViews = [
  {id:'payment',label:'Payment Gateways',icon:CreditCard},
  {id:'sms',label:'SMS & WhatsApp',icon:MessageSquare},
  {id:'biometric',label:'Biometric Devices',icon:Database},
  {id:'webhooks',label:'Webhooks',icon:Server},
] as const;
