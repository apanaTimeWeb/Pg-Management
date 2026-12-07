// RESPONSIBILITY: Shell-only navigation and presentation contracts.
import type { LucideIcon } from 'lucide-react';
export interface SuperadminNavigationLink {
  readonly key: string;
  readonly name: string;
  readonly href: string;
}
export interface SuperadminNavigationItem extends SuperadminNavigationLink {
  readonly icon: LucideIcon;
  readonly subItems?: readonly SuperadminNavigationLink[];
}
export interface SuperadminNavigationGroup {
  readonly label: string;
  readonly items: readonly SuperadminNavigationItem[];
}
export interface SuperadminNavigationHeaderProps {
  adminName: string;
  onLogout: () => void;
  onOpenNavigation: () => void;
}
