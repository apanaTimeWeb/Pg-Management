# profile_details — Feature migration record

Status: PARTIAL / NOT_VERIFIED_IN_SCOPE

- Canonical route: `/frontend_owner/owner_profile/profile_details`.
- Source: `my_profile/page.tsx` at `5a64b49236ec97f2a83e36fd9d1061f28cb9da13`.
- Preserved feature inventory: Personal information, PG information, contact, security/2FA, sessions, notification preferences, including existing incomplete panels.
- Open findings: Profile save uses browser alert; security and other controls are incomplete; verified identity and account API contracts missing.
- Required: verify API and permission contracts, complete functional closure, local schemas/MSW/harness, tests, theme contract, and canonical 22-section documentation.
- Runtime/build: NOT_VERIFIED.

This is a structural checkpoint, not an approved final feature specification.
