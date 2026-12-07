# Superadmin navigation — role shell

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Rule 0A.4. 19 primary sidebar destinations, role Profile and Login outside sidebar, typed URL contracts, header/sidebar, mobile native dialog, collapse, profile actions, theme/language controls and debounced route search. Root layout delegates shell rendering and holds role session/provider orchestration.

## Source map
- `components/SuperadminNavigationHeader.tsx`
- `components/SuperadminNavigationMobileDrawer.tsx`
- `components/SuperadminNavigationShell.tsx`
- `components/SuperadminNavigationSidebar.tsx`
- `config/superadmin_navigation.config.ts`
- `tests/SuperadminNavigationMatch.test.ts`
- `types/SuperadminNavigation.types.ts`
- `utils/superadminNavigationMatch.ts`

## Invariants
Navigation imports route configs only from business domains. Existing tab URLs retained, and role-specific aliases preserve renamed domain routes. Header alerts/notifications retain controls but show disconnected-feed states until verified contracts exist. Existing global record search was a placeholder; current navigation-only results are explicitly labelled.

## Open verification
Host auth remains mock/localStorage, host theme does not satisfy canonical palette/token mapping, full i18n/keyboard/accessibility verification and all runtime/build tests remain outstanding. Route matching and structural tests are authored, not executed.


## Phase 3 Batch 4 — route ambiguity and structural evidence

Role-host `SuperadminSourceViewRoutes` rejects the tab selector when the `view` query is repeated, matching the navigation ambiguity check; valid single-value view/tab behavior and explicit archived view are retained. The structural regression source now covers the five-to-twenty-file band, route, documentation, URL config, stub and harness for all 26 provisional capabilities. No tests executed; no full runtime navigation or backend claim.
