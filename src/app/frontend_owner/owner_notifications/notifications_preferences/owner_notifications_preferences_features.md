# notifications_preferences — Feature migration record

Status: PARTIAL / NOT_VERIFIED_IN_SCOPE

- Canonical route: `/frontend_owner/owner_notifications/notifications_preferences`.
- Source: `notifications/page.tsx — Channels Setup branch` at `5a64b49236ec97f2a83e36fd9d1061f28cb9da13`.
- Preserved feature inventory: In-app locked setting; email, SMS, WhatsApp and push toggles; save control.
- Open findings: Uncontrolled toggles and raw success alert do not persist preferences; API and validation missing.
- Required: verify API and permission contracts, complete functional closure, local schemas/MSW/harness, tests, theme contract, and canonical 22-section documentation.
- Runtime/build: NOT_VERIFIED.

This is a structural checkpoint, not an approved final feature specification.
