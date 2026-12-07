# Superadmin navigation — structural checkpoint
Status: PARTIAL / NOT_VERIFIED. Dedicated role shell under Architecture V1 Rule 0A.4.
## Existing source
Prior role layout, base commit bd15096a36e02bb20152bee8239685d82102332f, lines 41–153 and 155–573.
## Scope
19 primary menu destinations, all existing submenu hrefs, profile, responsive drawer, collapse, theme/language controls, logout confirmation. Root role layout retains auth/provider orchestration. Routes remain unchanged during this checkpoint; domain-local route config paths are transitional until autonomous submodule migration.
## Incomplete and unresolved
- Business-record global search has no verified backend contract; navigation-only search is explicitly labelled. Existing search control was an indefinite placeholder. System alerts/notifications retain dropdown controls and link to owning domains; hardcoded live claims are replaced with explicit disconnected-feed states. Live feed behavior requires verified backend contracts.
- Current auth guard legacy redirects, localStorage session, logout cache isolation and shared modal accessibility are existing issues, not verified or repaired here.
- Host globals.css token mapping/palette and next-intl baseline are non-compliant; this checkpoint consumes existing semantic classes and existing role translation provider without changing other roles. Full language coverage pending.
- Existing submenu URLs are preserved even where the target page ignores the tab. No business feature completeness claimed.
- 21-domain restructuring, final canonical config locations, 22-section documentation, host harness, browser tests and full release gate are pending. This is a shell-only interim commit, not a release.
## Verification commands
npm test -- --run src/app/frontend_superadmin/superadmin_navigation/tests/SuperadminNavigationMatch.test.ts
npx tsc --noEmit
npm run build
Run mobile keyboard/focus, responsive, theme, menu and logout smoke tests in host browser.
