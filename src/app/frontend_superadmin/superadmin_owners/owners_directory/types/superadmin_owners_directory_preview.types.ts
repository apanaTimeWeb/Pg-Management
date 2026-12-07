export interface SuperadminOwnersDirectorySample {
  id: string; name: string; pg: string; email: string; mobile: string;
  status: string; plan: string; lastLogin: string; created: string;
}
export interface SuperadminOwnersDirectoryPendingSample {
  id: string; name: string; pg: string; email: string; mobile: string;
  status: string; docsVerified: boolean; contactVerified: boolean; requestDate: string;
}
export interface SuperadminOwnersDirectoryListProps {
  search: string; setSearch: (value: string) => void;
  visibleOwners: SuperadminOwnersDirectorySample[];
  setSelectedOwner: (owner: SuperadminOwnersDirectorySample) => void;
}
export interface SuperadminOwnersDirectorySelectedProps {
  selectedOwner: SuperadminOwnersDirectorySample;
  setSelectedOwner: (owner: null) => void;
}
export interface SuperadminOwnersDirectoryPendingListProps { dummyPending: SuperadminOwnersDirectoryPendingSample[]; }
export interface SuperadminOwnersDirectoryCreatePreviewProps { createFlowSteps: string[]; }
