# notifications_inbox — Feature migration record

Status: PARTIAL / NOT_VERIFIED_IN_SCOPE

- Canonical route: `/frontend_owner/owner_notifications/notifications_inbox`.
- Source: `notifications/page.tsx — Inbox branch` at `5a64b49236ec97f2a83e36fd9d1061f28cb9da13`.
- Preserved feature inventory: All/unread filters, categories, notification cards, delivery channels, mark-all-read control and empty state.
- Open findings: Category and mark-all-read controls lack handlers; mock notification records remain; API not verified.
- Required: verify API and permission contracts, complete functional closure, local schemas/MSW/harness, tests, theme contract, and canonical 22-section documentation.
- Runtime/build: NOT_VERIFIED.

This is a structural checkpoint, not an approved final feature specification.
