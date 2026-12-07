// Actual route input for workspace and standalone preview; no external application-host service imports observed.
// Framework and package declarations come from their installed packages, not invented ambient modules.
export interface SuperadminCommunicationAnnouncementsHostInput {
  tab?: string;
  onViewChange?: (tab: string) => void;
}
