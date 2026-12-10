# Owner Notification Center — Domain Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE — S17A–S17C (source scope only).

## Existing sources
- Historical `notifications/page.tsx` (removed; redirect only in `next.config.ts`).

## Canonical sub-modules
- `notifications_inbox/` — `/frontend_owner/owner_notifications/notifications_inbox`
- `notifications_preferences/` — `/frontend_owner/owner_notifications/notifications_preferences`

## Migration notes
Inbox and Channels Setup now independent canonical secondary routes. The original cards, filters, switches and save control are retained; no fabricated persistence.

Source baseline: `5a64b49236ec97f2a83e36fd9d1061f28cb9da13`. Full architecture and runtime closure NOT_VERIFIED.

## S17A1 — Inbox decomposition
Ten fixtures, two unread flags/static badge, local All/Unread filter, six categories, original inert mark-all/category/card controls, channel metadata/icons and empty state retained. Main/header/filters/categories/list/card/channels/empty, typed hook/constants separated. Notices storage/simulated broadcasts, Preferences, Profile placeholders, Dashboard alerts and Student/Manager notification sources remain independent. 17 physical paths (11 added, 5 modified, 1 deleted). Config/contracts and routing closure pending S17A2. Source-only.

## S17A2 — Inbox leaf closure
Canonical prefixed contracts and URL config replace generic paths. Existing sidebar, domain layout/default and legacy Next redirect import the canonical Inbox config; Channels Setup link and all Preferences source files unchanged. All 26 Owner API source files searched for notification/read-state and notices/broadcast key symbols; no matches. Notices owns stored communication and simulated history, Profile and PG Settings notification placeholders remain separate, Dashboard alert sources and Student/Manager notification hooks are independent. StudentOperations.getNotifications has a Student hook consumer, not a verified Owner contract. Default-branch search returned no matches but does not establish exhaustive target-branch consumer closure. Installed Next docs unavailable via connector; existing redirect convention retained. 13 physical paths (2 added, 9 modified, 2 deleted). No runtime/build/backend/security/CI or full qualification.

## S17B — Preferences structural migration
Five original channel fixtures, locked In-App Always On, native uncontrolled Email/WhatsApp on and SMS/Push off, and alert-only save retained. Main/header/list/card/toggle/save, types/constants and canonical URL/config/contracts separated. No hook justified. Inbox display metadata, Notices controlled broadcast channels and simulated history, Profile/PG Settings placeholders, Dashboard and other-role notification sources remain independent. All 26 Owner API files scanned for channel/notification symbols with no matches; targeted consumer inspection only. Domain layout imports canonical Preferences config without visual change. 18 physical paths (10 added, 5 modified, 3 deleted). Existing partial Preferences theme contract retained unchanged for S17C reconciliation. Source-only; S17C reconciles the domain shell below.

## S17C — Domain structural closure
- Pure layout composes `OwnerNotificationsHeader` and `OwnerNotificationsNavigation`; domain constants own the original Inbox and Channels Setup links, and `owner_notifications_url_config.ts` composes both leaf URLs. Root redirects to Inbox with all supplied query values (including repeated keys); existing legacy frontend redirect remains temporary. Sidebar still targets Inbox and is active throughout the domain. Role navigation owns the extracted static, inert header bell; it is not an Inbox unread count or delivery trigger.
- Both leaf implementations remain unchanged: ten Inbox fixtures, two unread flags/static count, local All/Unread filter, six inert categories, five delivery indicators, empty states and inert actions; five Preferences channels, locked Always On, native uncontrolled defaults and alert-only save.
- Target-branch source inspection: Notices owns controlled WhatsApp/SMS/Email/Push broadcast state, spg_notices and simulated spg_broadcast_history; Profile notifications and PG Settings notifications are placeholders. Dashboard metric-driven operational alerts and executive sample alerts are separate. StudentOperations.getNotifications is used by the Student hook; Manager uses independent sample state; Cook fixtures, Parent child alerts, Staff inventory alerts and Superadmin preview rules are separate. OwnerDashboard and OwnerOperations inspected; earlier S17A/S17B 26-file Owner API scan recorded above. No verified Owner notification service contract identified in inspected sources; no cross-role borrowing or service relocation.
- Domain/Preferences theme documentation inventories existing tokens and legacy debt, not visual remediation. Role shell remains an existing oversized mixed host outside this batch except the notification navigation/bell extraction. No runtime/build/backend/security/CI or full five-gate verification. Installed Next docs unavailable through repository connector; query-forwarding follows existing Owner Profile route convention. Targeted source inspection is not an exhaustive repository-wide reference audit.
