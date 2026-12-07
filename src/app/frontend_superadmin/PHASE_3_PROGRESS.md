# Phase 3 — Source contract integration and standalone portability

Status: BOUNDED_STATIC_HANDOFF_DELIVERED / REPAIR_REQUIRED / FINAL_RELEASE_BLOCKED / STATIC_ONLY. Phase 2 user acceptance recorded in `fe6d1a9bdeeef5d40532533694135c99e1a43a1d` from accepted source `fef398af27ef703cf8b5357b6823602c688bc92d`.

The exact previously planned Phase 3 title and deliverables were not recoverable from the available conversation/repository evidence. The present scope is an explicitly selected continuation of the documented remaining conditions, not a claim to have recovered an original phase specification. Original supplied Architecture V1 and UI/UX rules remain authoritative. No production rollout, main merge, or backend scope expansion.

## Work packages

| Package | State |
|---|---|
| P3-01 presentation/host contract separation and real UI states | In progress: login and dashboard first changes below |
| P3-02 full preview transitive dependency closure and standalone harness evidence | Pending, 26 capability candidates; prior two partial static closures retained |
| P3-03 real backend API/DTO and authorization/tenant contract alignment, transport mocks | CONTRACT_MISSING where authoritative contracts absent; continue source-backed repairs independently |
| P3-04 remaining workflow and source-level validation, UI/UX, duplicate/inbound integration findings | Pending; preserve existing functionality and classify missing product behavior |
| P3-05 cumulative static re-audit and handoff | Pending; runtime DEFERRED_TO_HOST_RUNTIME |

## First implementation

- Authentication: move Next Link for the existing home destination out of the presentation component into the actual route host. Optional homeLink port preserves compatibility; native link fallback and isolated preview callback keep the existing destination. No new authentication behavior.
- Dashboard: render explicit empty states for injected empty metric arrays, label preview period as not connected to data, remove misleading cursor affordances from noninteractive sample alerts. Preserve original sample values, controls and unavailable actions. No fabricated transport.
- Two regression cases added to existing tests, existing empty fixture test strengthened. No tests executed.
- Precommit scoped literal import check: 13 repository import occurrences resolve in seven affected TS/TSX paths. Full compiler/runtime/semantic equivalence not verified. Seven source files, two capability feature maps and this progress report. No deletions, no outside-role writes. Existing security and G2/G4/G5 blockers remain.


## Consolidated Phase 3 execution batches

Use four larger bounded batches; each has one final cumulative static checkpoint rather than repeated administrative sub-batches. Internal tool groups are only implementation checkpoints, not separate user approvals. This is the selected Phase 3 plan, not a recovered original phase definition.

| Batch | Scope | Current status |
|---|---|---|
| 1 | All entry-screen inventory; actionable presentation/host navigation and preview-state corrections, regression source and static readback | BOUNDED_SOURCE_SCOPE_DELIVERED |
| 2 | All 26 standalone preview dependency closures, host ports, harness isolation and source-backed scenario coverage | BOUNDED_STATIC_SCOPE_DELIVERED; full portability not certified |
| 3 | Legacy adapter contracts, remaining lifecycle/validation/security source repairs, backend endpoint/DTO and MSW alignment against authoritative evidence only | BOUNDED_STATIC_SCOPE_DELIVERED / CONTRACT_MISSING; no server compliance certification |
| 4 | Cumulative rule-by-rule static verification, duplicate/inbound integration findings, documentation and conditional handoff | BOUNDED_STATIC_HANDOFF_DELIVERED / REPAIR_REQUIRED; freeze blocked |

### Batch 1 completed source scope

Baseline `9ac91c561002e805444b9ea17b346f31bbcc9e81`; immutable source candidate `45b37cba1acdf888719d0c284402cd02c27e669c`, tree `466526cf9e35d798ce1ff7a3d5d415dc7690bd3e`. The 28 component paths matching Main/Screen/Host (excluding explicitly named RouteHost wrappers) were read and inspected for direct host dependencies and selected UI-state issues. Eight capabilities repaired, 19 existing TypeScript/TSX/declaration paths modified, zero source additions/deletions. 10 regression cases added across eight existing test files; existing helpdesk empty fixture assertion strengthened. Tests not executed.

- `superadmin_analytics/analytics_reports`: The three global report selectors have accessible labels and an explicit preview-only description. The existing unsupported custom-date option remains visible but disabled because no custom-date workflow exists. Other choices remain editable; no reporting data is fabricated.
- `superadmin_audit/audit_logs`: The existing audit search now filters only the three source sample events by actor, action and property, with an explicit empty result; security badges explicitly identify samples and table header scopes are supplied. No server search, security assurance or audit authorization claimed.
- `superadmin_billing/billing_transactions`: Invoice/refund compatibility links now use native anchors with the existing host onNavigate port for ordinary clicks. Modifier/non-primary link behavior retains the real destination. The standalone presentation no longer imports next/link. Host route destinations and unavailable financial operations are unchanged.
- `superadmin_data_governance/data_governance_records`: Duplicate-review compatibility link now delegates normal clicks through the existing host navigation callback, retains native href behavior and removes next/link from standalone presentation. Existing import/export and duplicate writes remain unavailable.
- `superadmin_properties/properties_portfolio`: Onboarding compatibility link now delegates normal clicks through the existing host navigation callback, retains native href behavior and removes next/link from standalone presentation. Existing destination, sample selection and unavailable writes retained.
- `superadmin_tickets/tickets_helpdesk`: Selected detail is reconciled by ID against current supplied ticket records; removing the record clears detail, and replacing an existing record refreshes display. Empty KPI input now renders an honest status; table header scopes and static semantic hover styling added. No ticket writes, thread data or permission policy inferred.
- `superadmin_users/users_directory`: The module-owned host input now accepts optional readonly records of the existing SuperadminUsersDirectoryRecord type. Explicit empty arrays do not fall back to samples. Selection is reconciled by ID and current view, clearing on missing record/view change. The existing default fixture, debounced search and no-live-mutation policy remain. This is a presentation port, not a production API.
- `superadmin_owners/owners_directory`: The existing unavailable account actions now use a keyboard-accessible native disclosure instead of a hover-only disabled menu, with all mutation controls still disabled; view profile has a row-specific label and selection clears when leaving the all-owner view. Table header scopes added. No account or authorization behavior invented.

Static physical readback: all 19 changed source files fetched from immutable candidate and blob SHAs matched to a complete non-truncated Git tree. 47 literal absolute repository import occurrences resolved, no missing or relative paths, direct sibling-capability imports, explicit any/ts-ignore/ts-nocheck detected in changed source. Three presentation Next Link imports removed; existing onNavigate callbacks and hrefs preserved. No compiler, runtime, build, lint, test runner, CI dispatch or deployment. Max changed source length 280 lines (existing audit workspace remains oversized; further micro-modularization is open). No full whole-role closure, symbol resolution, WCAG or complete original-rule compliance claimed. Source evidence and eight corresponding feature maps updated, plus this single cumulative progress ledger.

Carry forward: role-host wrappers legitimately use Next navigation (onboarding Main is a route wrapper); master catalog still uses approved/host-owned useConfirm whose transitive closure must be verified; older archive components, deeper descendants, compatibility exports, all 26 API maps, genuine auth/tenant/permission and backend lifecycle contracts, MSW transport, and complete G2/G4/G5 remain unresolved. The user accepted Phase 2 administratively; no new release approval is inferred. Phase 3 remains IN_PROGRESS, with Batch 1 bounded scope delivered. 


## Batch 2 — Standalone module isolation

Status: BOUNDED_STATIC_SCOPE_DELIVERED / FULL_PORTABILITY_NOT_CERTIFIED.
Baseline `a672f5200123eb13b545f0700e0b44605594f17f`; immutable source candidate `cec1730a9d0456300474d14bec1ef8b9a10bca11` (tree `86b16468103dde3f963367c84f35bc3a40acd42b`). The complete non-truncated tree contained 26 standalone presentation harness files. Each harness was traversed through its literal imports, including type-only imports, until all reachable local files had been fetched and blob SHAs matched the physical tree. Original count 183 distinct capability-local files across 26 graphs; final count 184 (Owner Detail adds its existing URL config to the closure). The two affected dependency graphs were re-traversed at the immutable candidate; the other three modified harnesses retain identical imports except React useState, and all 16 changed source/test files were physically read back. Remaining graph sources are unchanged. This is a lexical closure, not TypeScript semantic resolution, installed package validation, whole-folder ZIP or runtime verification.

| Capability | Reachable files | Missing literal paths | External repository source imports | State |
|---|---:|---:|---:|---|
| superadmin_affiliates/affiliates_partners | 6 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_analytics/analytics_reports | 8 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_audit/audit_logs | 3 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_backups/backups_recovery | 8 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_billing/billing_invoices | 8 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_billing/billing_refunds | 8 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_billing/billing_transactions | 5 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_communication/communication_announcements | 7 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_dashboard/dashboard_overview | 3 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_data_governance/data_governance_duplicates | 7 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_data_governance/data_governance_records | 7 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_feature_flags/feature_flags_controls | 3 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_infrastructure/infrastructure_health | 7 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_integrations/integrations_providers | 6 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_login/login_authentication | 5 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_marketing/marketing_leads | 6 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_master_data/master_data_catalog | 12 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_owners/owners_detail | 11 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_owners/owners_directory | 9 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_plans/plans_subscriptions | 5 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_profile/profile_account | 9 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_properties/properties_onboarding | 8 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_properties/properties_portfolio | 11 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_settings/settings_configuration | 8 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_tickets/tickets_helpdesk | 5 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |
| superadmin_users/users_directory | 9 | 0 | 0 | STATIC_PREVIEW_CLOSURE_VERIFIED |

- Detected and removed two external repository dependencies: Master Data useConfirm and Owner Detail BaseEntity. Removed one Next Link dependency from the isolated Owner Detail presentation (production route still supplies Next Link); removed one ts-nocheck in its existing fixture.
- Three source-backed local fixture scenario selectors added to Dashboard, Tickets and Users. Existing two scenario selectors in Billing Invoices and Refunds remain. This provides five known harnesses with explicit ACTIVE_RECORDS/EMPTY_DATA switches; it is not full scenario completeness. All other harnesses retain their existing local previews, unavailable states or explicit workflow input; no invented data or network endpoints. HTTP 500/401/timeout MSW cases remain CONTRACT_MISSING pending authoritative endpoint/DTO semantics. Fixture scale tiers and virtualization are not certified.
- Five new component regression cases in existing tests (catalog category cancellation, owner link, three scenario selectors) and a new source-only regression test with 26 harness cases in `superadmin_navigation/tests/SuperadminNavigationStandalonePreviewClosure.test.ts`. None executed.
- 16 existing source paths read back, 28 repository import occurrences resolved, no direct sibling imports, missing/relative paths, explicit any, ts-ignore/ts-nocheck or browser storage references detected in those files. All 26 final reachable preview closures have zero detected external repository source imports or missing literal paths, and no detected browser-storage/fetch/suppression patterns. Theme CSS tokens and approved package declarations still belong to the host.
- No source deletion, runtime, build, lint, test runner, CI dispatch or deployment. Full submodule ZIP self-sufficiency (including archived pages, APIs, full host integration and tests), real transport mock parity, eight-point portability scoring and strict five-gate acceptance remain open; no 8/8 certification. Batch 3 owns contract and remaining lifecycle work, Batch 4 final audit. No backend contracts fabricated; no security finding waived.

Source repairs:
- superadmin_master_data/master_data_catalog: Reuses the existing capability-local delete dialog and the existing local catalog state (isDeleteOpen, deleteRecord, handleDelete) rather than importing the host useConfirm hook. Category changes cancel pending deletion, cancellation preserves the sample record, confirmation affects only the local preview. No server mutation.
- superadmin_owners/owners_detail: The exact existing BaseEntity structural fields are represented in a capability-local presentation type. The existing fixture is checked with satisfies readonly OwnerProfile[] rather than ts-nocheck. The actual Next route injects its existing Back to owners Link and the preview falls back to a native anchor with the same centralized href. No identity/authorization behavior is inferred.
- superadmin_dashboard/dashboard_overview: Harness now selects ACTIVE_RECORDS (existing input/default fixtures) or EMPTY_DATA (explicit empty metric arrays). Changing scenario resets the presentation state without live data requests; HTTP failure/permission/timeout parity remains CONTRACT_MISSING.
- superadmin_tickets/tickets_helpdesk: Harness now selects ACTIVE_RECORDS (existing input/default fixtures) or EMPTY_DATA (explicit empty tickets and metrics). Changing scenario resets selection without a live request. No fabricated HTTP responses.
- superadmin_users/users_directory: Harness now selects ACTIVE_RECORDS (existing input/default fixture) or EMPTY_DATA (explicit empty user records). Changing scenario resets selection without implying authentication or live data.


## Batch 3 — Business logic and API contracts (partial checkpoint)
Status: IN_PROGRESS / STATIC_ONLY / CONTRACT_MISSING. Baseline `3613121a142c6855b65ae325c5c3f236dbbe8575`; immutable source candidate `a3544bb3577d2119d405cfcaecfbf79ceed1b409`, tree `05187f8b95db44a23e4922b79f362e150b6bf212`.

Reviewed all eight existing capability-local API adapters (audit, dashboard, login, owner requests, plans, property pricing, settings, tickets), the common browser DB and HTTP client, selected lifecycle hooks and validation regression sources. Authentication login/verify and admin analytics/pgs Next API route handlers are TODO placeholder responses, not authoritative authentication, authorization, persistence or response DTO implementations. Repository tree has no Superadmin-specific backend route implementation or OpenAPI/Swagger filename detected; this does not establish absence of external backend contracts. Do not use placeholder success responses, invent URLs, or fabricate MSW parity.

Source changes (six existing files, three capabilities):
- Login local demonstration adapter rejects malformed direct-call input and uses existing credential form schema before reading storage; preserves email case/whitespace lookup normalization, existing role restrictions and password behavior. Regression case checks malformed input does not touch storage.
- Owners directory local request adapter rejects non-text optional lifecycle reasons before storage access. Existing accepted status values, missing/deleted record behavior and legacy string reason/message semantics unchanged. Regression case covers null, numeric and object reasons.
- Property portfolio pricing draft schema rejects whitespace-only property identifier/name without rewriting valid values or inventing seasonal ordering, adjustment limits or authorization policy. Existing adapter regression case extended.

Physical readback: complete non-truncated candidate tree; six modified TS files fetched at immutable commit and blob hashes matched; 19 literal repository import occurrences resolved, zero missing; compare shows six modifications, no added/deleted files or outside-role changes. Two new regression cases and one expanded case are source-only, not executed. No install, compiler, build, lint, runtime, test runner, CI dispatch or deployment.

Remaining in Batch 3: per-capability URL/contract map review, further lifecycle/integration and security source repairs, authoritative backend contracts including tenant authorization and auth/session, existing non-transactional plan/settings audit writes, browser-storage dependencies, owner request reason/message conflation, genuine DTO/error semantics and transport MSW coverage. Do not infer status transition policy or server identity from demo fields. No unconditional batch completion or release approval. Batch 4 not started.


## Batch 3 — Final bounded static checkpoint

Status: BOUNDED_STATIC_SCOPE_DELIVERED / CONTRACT_MISSING / STATIC_ONLY. The earlier partial checkpoint is preserved above. Continuation baseline `7131eb11811193c29a3dcc9608d60d7e7d7ceea1`; immutable implementation candidate `fc08390372dffa029cb4f8f76f89ad7925df497b`; feature-map and final regression candidate `e2ad6f81a4ca0761efe1791000223a7bcdceb239` (tree `3d51a9cda6f830eaae3b6a19a4746b4c5ced870a`). The exact original Phase 3 specification remains unavailable; this follows the selected four-batch plan and repository Architecture V1/UI-UX documents. Batch 4 may start with all blockers carried forward, not unconditional production approval.

### Contract inventory and disposition

All 26 capability URL config files were fetched from the continuation baseline. Each has one empty capability-owned API map. All 26 remain byte-identical to the Batch 2 baseline at the immutable candidate. The eight existing API adapters were inspected in the preceding checkpoint; the other 18 capabilities have no capability-local API implementation in this tree. Existing auth login/verify and admin analytics/pgs handlers are TODO placeholders and do not establish endpoint/DTO semantics, real session authentication or tenant authorization. Generic shared browser DB and HTTP wrapper do not establish an authoritative server contract. No endpoint or MSW handler was fabricated. No production transport enabled.

The 26 map dispositions are CONTRACT_MISSING: affiliates_partners, analytics_reports, audit_logs, backups_recovery, billing_invoices, billing_refunds, billing_transactions, communication_announcements, dashboard_overview, data_governance_duplicates, data_governance_records, feature_flags_controls, infrastructure_health, integrations_providers, login_authentication, marketing_leads, master_data_catalog, owners_detail, owners_directory, plans_subscriptions, profile_account, properties_onboarding, properties_portfolio, settings_configuration, tickets_helpdesk, users_directory.

Architecture V1 requires module-owned real/mock request parity, server authorization, tenant context and lifecycle integrity. A placeholder endpoint or an invented DTO would not satisfy those rules. Existing fixture previews retain their sample-only scope. Current API maps and absence of Superadmin-specific route implementations do not establish absence of contracts in external repositories/services.

### Continuation source changes

- Billing invoices: local search by supplied invoice number (trimmed, case-insensitive), separate no-match/empty states, stable invoice row key. Detail selection reconciles by ID against current supplied records; replacing a record refreshes its detail, removing it clears selection, reintroducing it does not reopen a stale detail. The selection hook accepts an optional source array to retain prior no-argument compatibility. Existing financial mutation/download/delivery controls remain disabled.
- Billing refunds: the same selection reconciliation against current supplied records. No invented approval/rejection state transition, notification, gateway mutation or financial contract.
- Plans and settings: the separate business-record write and audit insert are not transactional. Adapters now throw distinguishable local audit-write errors if the record update succeeds but the following audit insert fails. Plan legacy action closes the editor, requests its existing refetch and reports the partial outcome; settings legacy action reflects the updated local record carried by the error. No pretend rollback or success audit, no change to existing audit record fields. Legacy fixture refetch remains no-op where originally defined, and no production mutation is enabled.
- Re-read selected existing onboarding, master-data, owner detail, owner directory, user, billing, login, settings, plan, audit, tickets and property hooks/screens. Onboarding steps 2–5/save/activation, owner status/reset/notes, and ticket workflow remain intentionally unavailable or fixture-only; no field, state transition, tenant policy or authorization rule inferred. Owner request reason/message conflation cannot be resolved safely without a separate authoritative lifecycle field. Shared browser persistence, demo credentials/session, nontransactional audit and incomplete workflow are carried blockers.
- Five additional regression cases authored (invoice/refund record replacement/removal, invoice search, plan/settings partial audit failures); seven capability feature maps updated across both checkpoints. Cumulative seven new regression cases plus one expanded case. Tests not executed.

### Physical verification and limits

Compared Batch 2 baseline `3613121a142c6855b65ae325c5c3f236dbbe8575` with immutable candidate `e2ad6f81a4ca0761efe1791000223a7bcdceb239`: 27 existing paths modified (19 TS/TSX paths, seven capability feature maps, one progress ledger); zero added/deleted files or outside-role changes. Complete non-truncated 2,132-entry trees; all 26 preview harness paths retained; all 26 URL config blob SHAs unchanged. First checkpoint six source files physically read back, 19 literal repository imports resolved. Continuation 13 source files physically read back, 37 literal repository imports resolved; updated invoice regression file re-read at final candidate with no changed imports. Seven feature maps also read back and blob SHAs matched. Cumulative 56 checked import occurrences, zero missing. No semantic/compiler resolution, package installation, runtime, build, lint, test execution, CI dispatch or deployment. Full transitive closure re-audit and rule-by-rule acceptance belong to Batch 4. The repository AGENTS guidance refers to installed Next documentation; no installed dependencies were accessed in this static connector-only workflow.

### Handoff

Batch 3 is closed for the bounded source-backed static work described here, not for every server-dependent requirement. Batch 4: cumulative rule-by-rule static audit, duplicate/inbound compatibility checks, structural and preview dependency verification, explicit remaining G2/G4/G5 and security findings, documentation and conditional handoff. No contract, runtime, accessibility, security or release certification is implied. Retain the unresolved backend contracts, server auth/tenant/cache isolation, idempotency, real MSW parity, legacy browser persistence, nontransactional audit, incomplete product workflows and portability findings until independently resolved. No main merge.


## Batch 4 — final bounded handoff

Source/document candidate `40cc75a97a9ebff55f74839c336edaad86e56875`, baseline `257f0053a7492e65a3f4b8ac65a1a2cdc9ae3fef`. Original uploaded Architecture V1 and UI/UX bytes recovered. 26 physical candidates, 26 lexical preview graphs by 19 unchanged capability trees + seven re-read graphs, 26 unchanged empty API maps; 9 TS/TSX repairs/test sources, 5 owning maps updated, 14 exact candidate readbacks, 11 resolved literal repository imports. See `PHASE_3_FINAL_STATIC_HANDOFF.md` for the 26-row matrix, original rule disposition index, 14 freeze gates, specific inbound blockers, limitations and next-phase proposal. Four planned bounded batches delivered. REPAIR_REQUIRED / FINAL_RELEASE_BLOCKED; not complete prompt compliance. No runtime or release. No outside-role edits.
