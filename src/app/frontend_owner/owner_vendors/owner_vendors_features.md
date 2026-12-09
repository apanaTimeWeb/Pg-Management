# Owner Vendors — Domain Map

Status: PARTIAL — bounded structural migration RBG-S06F.

## Ownership and boundary evidence
- Vendor directory owns the existing local vendor profile records (vendor ID, name, service, contact, pending due and active/inactive status). The original UI creates vendor records, not accounting transactions or payment settlements. Independent owner navigation established. Production aggregate and integration contracts remain unverified.
- Canonical candidate: `vendors_directory/`, relocated from `accounts/vendors/page.tsx`. Existing modal and metric sections extracted into focused local components with parent state ownership. No new workflow, finance mutation, service or persistence introduced.
- Accounting and mixed Finance services remain distinct; pending due is displayed as the original sample field, not a verified ledger balance.
- Baseline: `c8fcc49c0579274e9b3b4a68257ee5a1aa2dc717`. 18 changed paths planned, including legacy deletion and Accounting domain map correction. Full documentation, five-gate qualification, schema/API, harness and runtime verification remain open.
