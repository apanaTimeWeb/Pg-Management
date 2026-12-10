# Owner beds — Domain Map

Status: PARTIAL — structural migration.

- `beds_directory/`

Four status-filtered pages consolidated after exact source comparison; available/occupied/maintenance status and create defaults preserved.

Baseline: `3b841e3e118c41654788784a594819b8f6777268`. Complete contracts, qualification and runtime checks pending.

## RBG-S22P — Bed-specific shared service internal separation
At baseline `a13532a71500a42e354a31e486ec7093ff239ed0`, Beds Directory gains original bed record construction and distinct room/property listing utilities. Public OwnerBeds service retains storage reads/writes, lookup, status update and public types. The existing mock directory remains independent and is not newly wired to the service. S21F seed, S22B/S22N property initialization, S22C/S22O Rooms and S22E student workflows retain their original contracts. Source-only, no new allocation or reservation workflow.
