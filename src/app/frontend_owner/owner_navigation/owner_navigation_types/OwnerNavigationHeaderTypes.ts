import type { MouseEvent } from 'react';
import type { SessionUser } from '@/lib/types';
import type { Property } from '@/app/frontend_owner/owner_lib/owner_api/owner_properties/OwnerTypes';

/** Presentation props only; no new session/property or permission contract. */
export interface OwnerNavigationProfileMenuProps {
  user: SessionUser | null;
  isProfileMenuOpen: boolean;
  onProfileMenuChange: (open: boolean) => void;
  onLogout: (event: MouseEvent<HTMLButtonElement>) => void;
}

export interface OwnerNavigationMobileHeaderProps extends OwnerNavigationProfileMenuProps {
  onOpenSidebar: () => void;
}

export interface OwnerNavigationPropertySelectorProps {
  properties: Property[];
  selectedPropertyId: string | 'all';
  isPropertyMenuOpen: boolean;
  onPropertyMenuChange: (open: boolean) => void;
  onSelectProperty: (id: string | 'all') => void;
}

export interface OwnerNavigationDesktopHeaderProps extends OwnerNavigationProfileMenuProps, OwnerNavigationPropertySelectorProps {}
