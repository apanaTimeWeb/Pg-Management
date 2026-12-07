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
