# Owner Rooms — Domain Map

Status: PARTIAL — canonical component relocation.

- rooms_directory: original room matrix and service directory, add-room modal, filters, KPIs, table and dynamic detail.
- Beds records are owned by owner_beds; existing shared services remain pending contract/consumer closure.

Legacy component adapters, dynamic route redirect, root loading/error and url_config remain pending root quarantine. No new API behavior invented.

## RBG-S22C — Bounded Rooms service separation
Rooms Directory now owns the existing room ordering comparator and single-room automatic bed initialization with local helper contracts. Public OwnerRooms/OwnerBeds service paths and record types, storage operations, deletion and audit behavior, S22B property bulk generation and existing consumers remain unchanged. Internal separation only; public consumer closure and complete autonomy remain pending. Source-only verification.

## RBG-S22O — Remaining room-specific internal separation
At baseline `ceca5bd413bbff547521febf7c87f786e67cc76a`, Rooms Directory gains original room record construction and property-scoped sorted list selection. Existing S22C comparator and delegated bed generation are unchanged and reused; the public OwnerRooms service retains storage reads/writes, update, deletion guard, audit operations, public types and consumer paths. S22B/S22N property initialization and S21F seed remain independent. No new allocation, building/floor or financial contract. Source-only.
