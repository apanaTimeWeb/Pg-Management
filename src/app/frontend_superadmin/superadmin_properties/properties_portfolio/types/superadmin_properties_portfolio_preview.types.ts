import type { SuperadminPropertiesPortfolioRecord, SuperadminPropertiesPortfolioView } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/types/superadmin_properties_portfolio.types';
export interface SuperadminPropertiesPortfolioListProps {
  activeTab: SuperadminPropertiesPortfolioView;
  setActiveTab: (tab: SuperadminPropertiesPortfolioView) => void;
  openOnboarding: () => void;
  search: string;
  setSearch: (value: string) => void;
  filteredPGs: SuperadminPropertiesPortfolioRecord[];
  setSelectedPG: (record: SuperadminPropertiesPortfolioRecord) => void;
}
export interface SuperadminPropertiesPortfolioSelectedProps {
  selectedPG: SuperadminPropertiesPortfolioRecord;
  setSelectedPG: (record: null) => void;
}
