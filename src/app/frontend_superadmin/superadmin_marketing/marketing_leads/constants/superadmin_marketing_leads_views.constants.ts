// Source-backed view identities, not backend entitlements.
import { Users, Search, Ticket } from 'lucide-react';
export const SuperadminMarketingLeadsViews = [
  {id:'leads',label:'Prospective Leads',icon:Users},
  {id:'seo',label:'SEO Config',icon:Search},
  {id:'promotions',label:'Banners & Offers',icon:Ticket},
] as const;
