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
