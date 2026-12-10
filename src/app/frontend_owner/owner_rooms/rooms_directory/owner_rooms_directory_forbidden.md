# rooms_directory — Boundaries

- Do not remove existing features, invent API behavior or cross-import sibling business code.
- Legacy mock data, incomplete actions and styles are unresolved findings, not approved conventions.
- No final compliance claim before actual verification.

## RBG-S22C preservation boundary
Retain public OwnerRooms and OwnerBeds service/type paths until exhaustive consumer closure. Preserve floor and number comparator, original room insertion, delegated bed creation, audit order, status updates, lowercase occupied deletion guard and soft-delete sequence. Do not merge with S22B property bulk initialization, normalize statuses, add rollback, new validation or a transport/facade. The leaf helper receives the existing host bed service rather than importing another business leaf. Existing portability gaps remain; source-only.

### RBG-S22O boundary
Preserve original room input spread, generated ID, timestamps and actor fields, property/deletion filter followed by the existing S22C comparator, caller-supplied rent/deposit/sharing/status, delegated bed initialization, lowercase occupied guard, bed-before-room soft-deletes and both audit writes. Do not normalize status case, merge S22B bulk generation, add allocation or building contracts, change lookup/deletion semantics or relocate public service/type paths. No new facade, alias or rollback claim.
