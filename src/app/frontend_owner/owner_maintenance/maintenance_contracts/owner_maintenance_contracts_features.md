# Owner Maintenance Contracts — Final Feature Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE (Owner source scope).

## Purpose
Existing read-only Annual Maintenance Contracts (AMC) capability. Owns the browser-record load, property/deletion filter, derived value and status counts, status presentation and contract table. No new contract lifecycle action or HTTP contract.

## Routes
- /frontend_owner/owner_maintenance/maintenance_contracts: canonical leaf page -> OwnerMaintenanceContractsMain -> OwnerMaintenanceContractsTable.
- /frontend_owner/owner_maintenance redirects to /frontend_owner/owner_maintenance/management, a routing-only host that mounts the same AMC table and consumes the same hook for shared KPI values. Original AMC default, header, refresh and three tabs retained.

## User flows
1. Open the mixed root (AMC default) or canonical leaf; records are read from spg_amc_contracts.
2. Select a property in existing owner shell; all or exact propertyId matching, excluding isDeleted, as before.
3. Refresh reloads current property records. In the mixed root, refresh also reloads the original schedule and complaint datasets in the original order.
4. Read service, vendor, contract amount, frequency, next service, expiry, status and contact. Phone link uses original tel: value. Empty records show the original empty message.

## Components and state
OwnerMaintenanceContractsMain manages loading/refresh lifecycle for the canonical entry. useOwnerMaintenanceContracts owns local contract state, load and original totalAmcValue/activeAmc/expiringAmc calculations; management host controls refresh timing. Table owns status badges and original columns/markup. No Zustand, TanStack Query or new persistence. Types are existing field shapes, not server DTOs. No new data validation.

## API and permissions
No verified HTTP endpoint; empty API map. Existing owner parent shell and property context remain authoritative. React, Next, Lucide and inherited theme. No sibling business dependencies. The route-only management host is the documented composition consumer, outside this leaf; no sibling business imports inside this leaf.

## Boundaries
See _forbidden.md and _theme_contract.md. The leaf keeps all original status variants to preserve fallback behavior even for unexpected stored status values. Complaint log and sample remain unchanged. No runtime, backend, security audit, CI or standalone qualification.

## S09D final integration
Existing AMC business sources unchanged from S09B. The leaf remains independently mounted by its page. See domain final map and integration guide for source evidence. Structural migration is complete within the requested Owner domain source scope. Existing browser storage, property/session providers and inherited styling are retained; no verified API/standalone/runtime/production/security/accessibility/theme/CI qualification. Installed Next.js guide inspection was unavailable through the repository connector; existing Next route conventions were used. Other roles/repository-wide references were not exhaustively scanned.

## RBG-S21C — Legacy shared demo-seed fixture ownership
` owner_maintenance_contracts_mocks/fixtures/OwnerMaintenanceContractsSeedFixtures.ts ` contains the original `spg_amc_contracts` browser demo seed records as a fresh factory `createOwnerMaintenanceContractsSeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls it at the original collection position and retains the existing storage write. This is separate from feature-local UI samples, API/MSW contracts and live data; no new UI wiring or business behavior. The original record expressions, IDs, field values and date calculations are retained. Source-only; no runtime qualification.
