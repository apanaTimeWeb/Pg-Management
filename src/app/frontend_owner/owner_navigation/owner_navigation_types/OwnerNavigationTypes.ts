import type { LucideIcon } from 'lucide-react';
import type { OwnerComplaintsTicketsRouteView } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_utilities/OwnerComplaintsTicketsRouteUtilities';

export interface OwnerNavigationSubItem {
  label: string;
  href: string;
}

interface OwnerNavigationItemBase {
  key: string;
  label: string;
  icon: LucideIcon;
}

export type OwnerNavigationGroupConfig = OwnerNavigationItemBase & { subItems: readonly OwnerNavigationSubItem[]; href?: never };
export type OwnerNavigationItemConfig = OwnerNavigationGroupConfig | (OwnerNavigationItemBase & { href: string; subItems?: never });

export interface OwnerNavigationSidebarProps {
  pathname: string;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export interface OwnerNavigationItemProps extends OwnerNavigationSidebarProps {
  item: OwnerNavigationItemConfig;
  complaintView?: OwnerComplaintsTicketsRouteView;
}
