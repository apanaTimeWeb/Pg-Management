# Owner Notification Preferences — Feature Map

Status: STRUCTURAL_MIGRATION_COMPLETE — S17B (Preferences leaf source scope). Baseline be5ee24b360988e1b707e88e1096063f87ff225b.

- Original Channels Setup branch from notifications/page.tsx (5a64b49236ec97f2a83e36fd9d1061f28cb9da13); canonical route /frontend_owner/owner_notifications/notifications_preferences.
- Main composes header, list/card, channel toggle and save. Five original channel fixtures in original order: In-App locked Always On; Email and WhatsApp default checked; SMS and Push default unchecked. Labels, descriptions, icons/colors, positional keys, card layout and native uncontrolled defaultChecked retained.
- Save Channel Preferences retains exactly alert('Preferences saved!'); no form submission, state hook, persisted settings, backend API or actual delivery. Locked channel renders original badge, not a checkbox.
- Inbox channel indicators are display metadata, not preference state. Notices broadcast uses independent controlled channel state and simulated spg_broadcast_history, not a preference consumer. Profile and PG Settings notification tabs remain placeholders; role header bell and Dashboard alerts independent. Student/Manager notification hooks and Superadmin preview settings are distinct.
- All 26 Owner API source files checked for notification/channel/WhatsApp/sendSms/sendEmail/pushSubscription and notice/broadcast key symbols; no matches. Shared keys has broadcasts but no preference key. No verified Owner channel service consumer found in inspected sources. No service relocation or invented contract.
- Canonical prefixed components/types/constants/contracts and URL config; domain Channels Setup import updated, route unchanged, API map empty, no-host-import stub retained. Domain composition/query-forwarding and existing partial theme contract reconciliation deferred to S17C to respect path ceiling.
- Source-only; targeted reference inspection, default-branch search returned no matches but cannot establish exhaustive target-branch consumer closure. Installed Next documentation unavailable via connector; existing route convention retained. Runtime/build/backend/security/CI and full rulebook qualification excluded.

## S17C — Domain reconciliation
Domain header/navigation, canonical route aggregation and default Inbox query forwarding now complete in source scope. Preferences route and controls unchanged; exact existing theme-class inventory reconciled in the leaf theme contract with legacy debt documented, not remediated. No service integration or runtime verification.
