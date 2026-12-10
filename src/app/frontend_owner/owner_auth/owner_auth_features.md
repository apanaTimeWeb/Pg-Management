# Owner Owner authentication (infrastructure) — Domain Map

**Migration status:** PARTIAL — S20A Owner Login structurally migrated; first login and auth infrastructure closure pending.

## Ownership

Owner authentication (infrastructure). Role infrastructure, not counted as a business sidebar domain.

## Existing sources

- `owner_login`
- `owner_first_login`
- `owner_lib/owner_auth`
- `owner_components/OwnerRequireOwner.tsx`
- `OwnerForcePasswordChangeModal.tsx`

## Candidate autonomous capabilities

- `auth_login`
- `auth_first_login`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Existing routes remain authoritative until their atomic migration batch is completed.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.

## S20A — Owner Login
- Baseline 49db512a152e6f5c5bd7de0ece8265d990f4cae2. Canonical auth_login owns Main, Brand, Form, Demo, Hero, local hook, presentation types, defaults, URL config, page and original loading/error presentation. Legacy physical owner_login page composes the same canonical Main and keeps original boundary files and generic URL config for later closure. Legacy business component deleted. No new alias or guard behavior; both physical routes inherit same role layout.
- Existing synchronous OwnerAuth.login(expectedRole owner), setSession, mustChangePassword redirect targets, error fallback and loading sequence retained. Existing native required email/password, controlled inputs, visibility toggle, live demo text and desktop/mobile ThemeToggle remain. No validation or persistence added.
- OwnerAuth and OwnerSession also consumed by first login/role guard/host; shared frontend_login has separate LoginAuth/LoginSession and forced-password modal uses them. Unified login has distinct role selection/timers/redirect and is untouched. HTTP auth/login route is existing 501 placeholder, not wired. No service relocation. Existing demo-only/browser storage behavior and existing live password display retained as legacy debt, not production qualification.
- Source evidence: guard matches /owner/login while old physical path is /frontend_owner/owner_login; no physical /owner/login route or alias found in tree/Next config. Existing /owner/first-login and /owner/dashboard destinations also remain unchanged. Canonical route is structural only, not proof of usable login. Do not activate unresolved aliases or rewrite auth conditions in this batch. Targeted reference inspection; default-branch search not exhaustive for target branch.
- 18 physical paths, source-only; installed Next docs unavailable through connector. First login and shared auth infrastructure closure follow independently. Runtime/build/backend/security/CI and full qualification NOT_VERIFIED.
