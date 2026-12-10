# Owner My Profile — Domain Map

**Status:** PARTIAL — S16A Profile Details leaf structurally migrated; S16B domain closure pending.

## Existing sources
- `my_profile/page.tsx`

## Canonical sub-modules
- `profile_details/` — `/frontend_owner/owner_profile/profile_details`

## Migration notes
Retains all existing tabs; canonical page honors previously ignored ?tab= links. Separate security or notification preference ownership still requires verified contracts.

Source baseline: `5a64b49236ec97f2a83e36fd9d1061f28cb9da13`. Full architecture and runtime closure NOT_VERIFIED.

## S16A1 — Profile Details decomposition
Six tabs, original uncontrolled personal fields, alert-only save, inert camera/logout/password/2FA/revoke controls, three sample sessions and three placeholders retained. Main, header, tabs, personal/photo/fields, security/password/2FA, sessions and placeholder separated; typed tab hook/constants. Existing query validation and keyed remount preserved. Auth/session, first-login, role logout, property settings and notification sources remain independent. 18 physical paths (14 added, 3 modified, 1 deleted). Config/contracts and documentation closure pending S16A2. Source-only.

## S16A2 — Profile Details leaf closure
Canonical prefixed contracts and URL configuration replace generic paths. Existing domain root, sidebar, mobile/desktop profile menu links and legacy Next redirect use canonical config. Personal/security/sessions links retain exact query values. Profile remains sample-only: OwnerAuth/OwnerSession consumers include login/first login; role layout uses its own clearSession and forced-password modal (shared frontend_login auth/session); owner lifecycle reset is distinct. Settings sample and stored property settings, Notification Inbox/Channels remain independent. Targeted target-branch inspection; no exhaustive repository-wide reference closure. 12 physical paths (2 added, 8 modified, 2 deleted). No runtime/build/backend/security/CI or full qualification. S16B domain closure pending.
