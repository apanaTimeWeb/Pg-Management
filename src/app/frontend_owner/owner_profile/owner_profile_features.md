# Owner My Profile — Domain Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE — S16A–S16B (Owner source scope).

## Existing sources
- `my_profile/page.tsx`

## Canonical sub-modules
- `profile_details/` — `/frontend_owner/owner_profile/profile_details`

## Migration notes
Pure routing domain; profile_details owns the existing sample viewer and six tabs. Authentication, sessions, property settings and notification workflows remain independently owned. No verified profile persistence contract.

Source baseline: `5a64b49236ec97f2a83e36fd9d1061f28cb9da13`. Full architecture and runtime closure NOT_VERIFIED.

## S16A1 — Profile Details decomposition
Six tabs, original uncontrolled personal fields, alert-only save, inert camera/logout/password/2FA/revoke controls, three sample sessions and three placeholders retained. Main, header, tabs, personal/photo/fields, security/password/2FA, sessions and placeholder separated; typed tab hook/constants. Existing query validation and keyed remount preserved. Auth/session, first-login, role logout, property settings and notification sources remain independent. 18 physical paths (14 added, 3 modified, 1 deleted). Config/contracts and documentation closure pending S16A2. Source-only.

## S16A2 — Profile Details leaf closure
Canonical prefixed contracts and URL configuration replace generic paths. Existing domain root, sidebar, mobile/desktop profile menu links and legacy Next redirect use canonical config. Personal/security/sessions links retain exact query values. Profile remains sample-only: OwnerAuth/OwnerSession consumers include login/first login; role layout uses its own clearSession and forced-password modal (shared frontend_login auth/session); owner lifecycle reset is distinct. Settings sample and property-context settings, Notification Inbox/Channels remain independent. Targeted target-branch inspection; no exhaustive repository-wide reference closure. 12 physical paths (2 added, 8 modified, 2 deleted). No runtime/build/backend/security/CI or full qualification. S16B domain closure pending.

## S16B — Domain structural closure
Baseline d4e9a9a11525924369b709834f877e0d9517cfd3. Pure domain config composes leaf route/tab constants; root forwards all query values including repeated keys; single-leaf layout remains pass-through. Sidebar and both profile menus retain original link labels, order, classes, click handlers and destinations. Sidebar active matching includes root/descendants; role PROFILE entry points to the existing canonical leaf. Next legacy redirect remains permanent:false. No new public alias. All profile leaf executable files unchanged.

Actual consumers rechecked: OwnerLoginMain invokes OwnerAuth.login and OwnerSession.setSession; OwnerFirstLoginMain invokes OwnerAuth.changePassword and OwnerSession.getSession/setSession; OwnerGuards and OwnerPropertyContext use OwnerSession.getSession; OwnerLayout uses getSession/clearSession and mounts OwnerForcePasswordChangeModal, which imports shared frontend_login LoginAuth.changePassword and LoginSession.getSession and writes the existing current-session key. Owner lifecycle resetPassword remains a separate administrative operation with audit write. Do not move or merge any of these services into the local sample profile viewer.

Settings boundary clarification: pg_settings has independent sample fields and alert save; OwnerSettingsMain consumes property/session context and simulates save with a timer, not a verified persistent update (corrects earlier stored-settings wording). Notification Inbox owns its sample records/unread filtering; Channels Setup owns separate sample controls and alert save. Profile PG/contact/notifications tabs remain placeholders. No new service-backed behavior, field, permission, authentication or notification contract. Targeted target-branch source inspection and tree inventory; code search covers default branch and returned no matches, so exhaustive repository-wide reference closure not established. AGENTS.md installed Next docs unavailable through GitHub connector; existing repository query-redirect convention reused. 13 physical paths (1 added, 12 modified, 0 deleted). Structural documentation reconciled, full rulebook/theme/delivery qualification and runtime/build/backend/security/CI excluded.
