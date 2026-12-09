# Owner Owner authentication (infrastructure) — Domain Map

**Migration status:** PLANNED — domain directory established; code not yet relocated

## Ownership

Owner authentication (infrastructure). Role infrastructure, not counted as a business sidebar domain.

## Existing sources

- `owner_login`
- `owner_first_login`
- `owner_lib/owner_auth`
- `owner_components/OwnerRequireOwner.tsx`
- `OwnerForcePasswordChangeModal.tsx`

## Candidate autonomous capabilities

- `auth_login`
- `auth_first_login`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Existing routes remain authoritative until their atomic migration batch is completed.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.
