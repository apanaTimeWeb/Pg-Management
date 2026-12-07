# Phase 3 — Source contract integration and standalone portability

Status: IN_PROGRESS / STATIC_ONLY. Phase 2 user acceptance recorded in `fe6d1a9bdeeef5d40532533694135c99e1a43a1d` from accepted source `fef398af27ef703cf8b5357b6823602c688bc92d`.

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
| 2 | All 26 standalone preview dependency closures, host ports, harness isolation and source-backed scenario coverage | Pending |
| 3 | Legacy adapter contracts, remaining lifecycle/validation/security source repairs, backend endpoint/DTO and MSW alignment against authoritative evidence only | Pending / CONTRACT_MISSING where external requirements absent |
| 4 | Cumulative rule-by-rule static verification, duplicate/inbound integration findings, documentation and conditional handoff | Pending |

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
