# Owner Notification Center — Domain Map

**Status:** PARTIAL — structural relocation; verification pending.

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
