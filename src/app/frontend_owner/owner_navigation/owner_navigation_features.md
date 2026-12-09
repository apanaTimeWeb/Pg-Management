# Owner Role navigation (infrastructure) — Domain Map

**Migration status:** PLANNED — domain directory established; code not yet relocated

## Ownership

Role navigation (infrastructure). Role infrastructure, not counted as a business sidebar domain.

## Existing sources

- `owner_components/OwnerLayout.tsx`
- `OwnerPropertyContext.tsx`
- `OwnerI18n.tsx`
- `owner_url_config.ts`

## Candidate autonomous capabilities

- `Role navigation per Rule 0A.4`
- `host ownership verification pending`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Existing routes remain authoritative until their atomic migration batch is completed.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.

## S08C — Complaint navigation contract adoption
OwnerLayout imports OWNER_COMPLAINTS_TICKETS_ROUTES and resolveOwnerComplaintsTicketsView from the leaf URL configuration and its route-only utilities respectively. Three existing complaint sidebar items target canonical query views; existing Maintenance link and other groups unchanged. Query-aware active matching scoped to complaint group via Suspense-wrapped child. Domain tabs expose the existing Oversight view as well. Dashboard quick action/config consume canonical route contract. No navigation infrastructure relocation or runtime claims; role-wide navigation ownership remains planned.

S08C naming follow-up: canonical URL config is now `owner_complaints_tickets_url_config.ts`; query resolution comes from `OwnerComplaintsTicketsRouteUtilities.ts`. No business dependency added.
