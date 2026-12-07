// @ts-nocheck
export interface SuperadminFeatureFlagsControlsOwner {
  id: string;
  businessName: string;
  planId: string;
  // Other fields exist from listOwners but these are what we use in UI
}

export interface SuperadminFeatureFlagsControlsHeaderProps {}

export interface SuperadminFeatureFlagsControlsToolbarProps {
  search: string;
  setSearch: (val: string) => void;
}

export interface SuperadminFeatureFlagsControlsTableProps {
  owners: SuperadminFeatureFlagsControlsOwner[];
  availableFeatures: string[];
  onToggle: (ownerId: string, feature: string) => void;
}
