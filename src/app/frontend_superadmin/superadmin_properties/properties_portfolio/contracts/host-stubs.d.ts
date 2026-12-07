// Actual presentation port; not a server/API or authentication declaration.
import type { SuperadminPropertiesPortfolioNavigation } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/contracts/SuperadminPropertiesPortfolioNavigation';
export interface SuperadminPropertiesPortfolioHostInput {
  tab?: string;
  onViewChange?: (tab: string) => void;
  navigation: SuperadminPropertiesPortfolioNavigation;
  onNavigate: (href: string) => void;
}
