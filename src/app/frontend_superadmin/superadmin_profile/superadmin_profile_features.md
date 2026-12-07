# Personal profile — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Personal information; security and 2FA; personal sessions; notification preferences. Personal account and platform-wide audit sessions must remain separate.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_profile` (query-preserving redirect).
- Capability: `superadmin_profile/profile_account`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Personal account and platform-wide audit sessions must remain separate.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
