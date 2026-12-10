# Owner Notification Center — Domain Map

**Status:** PARTIAL — S17A Inbox and S17B Preferences leaves structurally migrated; S17C domain closure pending.

## Existing sources
- `notifications/page.tsx`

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
Five original channel fixtures, locked In-App Always On, native uncontrolled Email/WhatsApp on and SMS/Push off, and alert-only save retained. Main/header/list/card/toggle/save, types/constants and canonical URL/config/contracts separated. No hook justified. Inbox display metadata, Notices controlled broadcast channels and simulated history, Profile/PG Settings placeholders, Dashboard and other-role notification sources remain independent. All 26 Owner API files scanned for channel/notification symbols with no matches; targeted consumer inspection only. Domain layout imports canonical Preferences config without visual change. 18 physical paths (10 added, 5 modified, 3 deleted). Existing partial Preferences theme contract retained unchanged for S17C reconciliation. Source-only; S17C final domain closure pending.
