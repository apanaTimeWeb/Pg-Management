# Owner Attendance — Domain Map

Status: PARTIAL — bounded structural migration RBG-S05B.

- Canonical candidate: `attendance_records/`.
- Student marking screen (local sample records) and staff monitoring screen (existing staff attendance service reads) have been physically relocated as separate components. No shared state, mock-data merge, invented API or altered service behavior.
- Canonical base URL displays students; `?view=staff` displays staff. The old `/frontend_owner/owner_attendance` entry preserves staff monitoring; the old `/frontend_owner/attendance` entry redirects to students.
- Domain boundary is provisional: student and staff data/lifecycle contracts differ at source level, but no verified student backend aggregate was supplied. Reassess the 3-point independence test and 5-gate qualification before final isolation; do not claim one shared aggregate.
- Temporary compatibility import, legacy url_config and existing loading/error boundaries remain pending branch-wide consumer and root-quarantine closure.
- Baseline: `7daaf0f756398eb206fbaf32873f226da06c3721`. Complete documentation and runtime verification pending.
