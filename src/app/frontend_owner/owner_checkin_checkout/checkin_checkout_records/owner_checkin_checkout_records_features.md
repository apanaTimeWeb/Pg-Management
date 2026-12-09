# Check-in / check-out records — Migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S05A.

## Source evidence and structural findings
1. Combined records screen implemented directly in `check_in_out/page.tsx` (177 lines).
2. Check-in page outside canonical role-prefixed domain.
3. Check-out page outside canonical role-prefixed domain.
4. History page outside canonical role-prefixed domain.
5. Transfers page outside canonical role-prefixed domain.
6. Four placeholder pages are duplicate implementations differing only in headings/descriptions/export names; no distinct transfer contract established.
7. Canonical domain had no route shell or leaf page.
8. Canonical typed route map absent; sidebar used old literal path.

## Structural closure
- Combined records UI and generic list UI relocated into two local components. Preserve existing tabs, filters, modals, actions, row content and pagination controls.
- Legacy generic view uses validated `view` route parameter. Explicitly marks sample records. Five legacy route files replaced by host redirects. No extra business page copies.
- Original fields are not bound to creation payload; record additions are mock only. Details, generic Add New, Export, Filters, edit/view and pagination controls remain incomplete. No verified transfer, check-in or checkout API contract supplied.
- Source baseline: `640e3fe1762e61c24c833d209ab4f649cb6bfc5d`.
- Full documentation, API, query schemas, tenant and permission contracts, form closure, localization, theme, MSW, tests and standalone execution remain open.
