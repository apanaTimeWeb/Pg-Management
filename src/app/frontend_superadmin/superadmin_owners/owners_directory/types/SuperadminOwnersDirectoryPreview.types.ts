export interface SuperadminOwnerDirectorySample {
  id: string; name: string; pg: string; email: string; mobile: string;
  status: string; plan: string; lastLogin: string; created: string;
}
export interface SuperadminOwnerPendingSample {
  id: string; name: string; pg: string; email: string; mobile: string;
  status: string; docsVerified: boolean; contactVerified: boolean; requestDate: string;
}
export interface SuperadminOwnerDirectoryListProps {
  search: string; setSearch: (value: string) => void;
  visibleOwners: SuperadminOwnerDirectorySample[];
  setSelectedOwner: (owner: SuperadminOwnerDirectorySample) => void;
}
export interface SuperadminOwnerDirectorySelectedProps {
  selectedOwner: SuperadminOwnerDirectorySample;
  setSelectedOwner: (owner: null) => void;
}
export interface SuperadminOwnerPendingListProps { dummyPending: SuperadminOwnerPendingSample[]; }
export interface SuperadminOwnerCreatePreviewProps { createFlowSteps: string[]; }
