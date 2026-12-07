// Source-backed presentation port; not a server/API or authentication declaration.
import type { SuperadminDataGovernanceRecordsNavigation } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/contracts/SuperadminDataGovernanceRecordsNavigation';
export interface SuperadminDataGovernanceRecordsHostInput {
  tab?: string;
  onViewChange?: (tab: string) => void;
  navigation: SuperadminDataGovernanceRecordsNavigation;
  onNavigate: (href: string) => void;
}
