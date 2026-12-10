# Attendance records — Boundaries

- No feature eviction, fabricated API contract, merged staff/student dataset or new local business persistence.
- No claiming demo attendance is live data or staff monitoring is a marking workflow.
- Existing legacy host/service imports remain open; no new sibling dependency introduced.
- No delivery freeze or compliance claim before verified closure.

### RBG-S22H structural boundary
Keep one implementation of the extracted daily staff lookup and record construction. Do not change UTC date calculation, first-match behavior, legacy staffId fallback, original lack of a status predicate, deletion/property/date filters, att ID, independent timestamp calls or existing-record early return before insert. Retain the original owner-property scope reads and public OwnerAttendance imports until exhaustive consumer closure; no new facade, alias, student/staff dataset merger, authorization or audit contract. Preserve the S21D seed behavior.
