# Owner Maintenance Contracts — S09B Feature Map

**Status:** AMC_STRUCTURAL_MIGRATION_COMPLETE. Domain integration closure pending.

## Purpose
Existing read-only Annual Maintenance Contracts (AMC) capability. Owns the browser-record load, property/deletion filter, derived value and status counts, status presentation and contract table. No new contract lifecycle action or HTTP contract.

## Routes
- /frontend_owner/owner_maintenance/maintenance_contracts: canonical leaf page -> OwnerMaintenanceContractsMain -> OwnerMaintenanceContractsTable.
- /frontend_owner/owner_maintenance: existing mixed management screen mounts the same table for AMC and consumes the same hook for shared KPI values. Existing default AMC tab, header, refresh and remaining views stay in place until domain closure.

## User flows
1. Open the mixed root (AMC default) or canonical leaf; records are read from spg_amc_contracts.
2. Select a property in existing owner shell; all or exact propertyId matching, excluding isDeleted, as before.
3. Refresh reloads current property records. In the mixed root, refresh also reloads the original schedule and complaint datasets in the original order.
4. Read service, vendor, contract amount, frequency, next service, expiry, status and contact. Phone link uses original tel: value. Empty records show the original empty message.

## Components and state
OwnerMaintenanceContractsMain manages loading/refresh lifecycle for the canonical entry. useOwnerMaintenanceContracts owns local contract state, load and original totalAmcValue/activeAmc/expiringAmc calculations; mixed parent controls refresh timing. Table owns status badges and original columns/markup. No Zustand, TanStack Query or new persistence. Types are existing field shapes, not server DTOs. No new data validation.

## API and permissions
No verified HTTP endpoint; empty API map. Existing owner parent shell and property context remain authoritative. React, Next, Lucide and inherited theme. No sibling business dependencies. The mixed domain wrapper is a temporary composition consumer until domain closure.

## Boundaries
See _forbidden.md and _theme_contract.md. The existing preventive schedule status map is retained in the mixed parent for that view; the leaf keeps all original status variants to preserve fallback behavior even for unexpected stored status values. Complaint log and sample remain unchanged. No runtime, backend, security audit, CI or standalone qualification.
