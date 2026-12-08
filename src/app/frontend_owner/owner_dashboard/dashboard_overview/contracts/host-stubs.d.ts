/** PF-EX-001 host contract inventory. Module-scoped deliberately: the repository tsconfig
 * includes all .d.ts files, so global alias declarations would shadow actual Owner modules.
 * The isolated runner must map real import paths to test adapters implementing these contracts.
 * This is a typed integration contract, NOT proof of standalone ambient resolution or auth.
 */
import type { OwnerDashboardOverviewMetrics } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/types/owner_dashboard_overview.types';

/** Existing useOwnerPropertyContext subset consumed by ExecutiveView and the operational hook. */
export interface OwnerDashboardOverviewHostPropertyContext {
  properties: { id: string; name: string }[];
  selectedPropertyId: string;
  loading: boolean;
}
/** Existing getSession subset; client-supplied identity is never authoritative. */
export interface OwnerDashboardOverviewHostSession {
  id: string;
  role: string;
}
export interface OwnerDashboardOverviewHostContracts {
  useOwnerPropertyContext(): OwnerDashboardOverviewHostPropertyContext;
  getSession(): OwnerDashboardOverviewHostSession | null;
  dashboardApi: { getOwnerMetrics(ownerId: string, selectedPropertyId: string): OwnerDashboardOverviewMetrics };
}
/** Required from the actual host; no implementation or permissive global stub is provided. */
export interface OwnerDashboardOverviewHostIntegrationRequirements {
  trustedSessionAndScope: 'BACKEND_ENFORCEMENT_REQUIRED_NOT_VERIFIABLE_FROM_FRONTEND';
  realReadContract: 'CONTRACT_MISSING';
  runtimeDependencies: 'REQUIRED';
}
