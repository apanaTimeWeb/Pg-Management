# Accounting tax — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S06G (relocation-only checkpoint).

## Structural findings and bounded closure
1. Tax screen lived in a legacy owner_tax directory; original business source relocated by existing Git blob identity.
2. Legacy route page outside canonical domain; replaced by host redirect.
3. Canonical tax leaf route absent; thin page entry created.
4. Canonical typed tax route config absent; added.
5. Accounting domain layout lacked a tax link; added.
6. Role sidebar lacked Tax & Compliance link; added under Accounting.
7. Leaf documentation trio absent; partial source-based documentation added and domain map updated.
8. Host-contract inventory absent; added with standalone compilation explicitly unverified.

## Preserved behavior
- Original component byte-for-byte unchanged: GST default tab, TDS and Compliance tabs, dashboard metrics, business banner, checklist, original report and bundle demonstration JSON downloads, status indicators and Upload Documents control. No new financial or statutory behavior.
- The legacy import path is a temporary compatibility adapter; original exported component identifier retained until consumer closure and safe source refactoring.

## Open findings and blockers
- Planned extraction of the GST, TDS and Compliance panels and demo fixtures was blocked by a connector safety check. The checkpoint is narrowed to relocation of the original repository blob, not source rewriting. Internal export naming, single-component structure and source-file-count qualification remain open.
- Hardcoded demonstration tax values, due dates, registration fields and checklist status are not verified legal or operational facts. No production filing, compliance or API claim. Existing upload control unwired and demo download object URL not revoked. Non-tax license ownership remains provisional.
- Full documentation, API contracts, root compatibility cleanup, MSW, standalone harness, typecheck/build and runtime verification pending.

Baseline: `8d5d1d3bfe807867a778f4cdaef695e291ae6255`. Original component blob: `c75bea65033d388b13ba96b704a533cd9a6c8b77`. Planned workload: 13 changed paths. Verify unchanged blob identity and route/scope before commit.
