// Source-backed view identities, not backend entitlements.
import { Users, CreditCard, Settings } from 'lucide-react';
export const SuperadminAffiliatesPartnersViews = [
  {id:'partners',label:'Active Partners',icon:Users},
  {id:'payouts',label:'Commission Payouts',icon:CreditCard},
  {id:'settings',label:'Program Settings',icon:Settings},
] as const;
