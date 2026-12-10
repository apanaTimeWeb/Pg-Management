# Students — Domain map

Status: PARTIAL / NOT_VERIFIED

- Canonical candidate: `owner_students/students_directory/`.
- Service directory, detailed mock overview, four identical status pages and dynamic detail retained. Legacy adapters and route redirects remain until consumer closure. Cross-role StudentMember/studentOperationsApi imports, finance mutation coupling and browser storage remain open.
- Baseline: `f1b50197c4b7d9752e61a5f05d33b0f774a0ca1c`.
- Full five-gate, contract and runtime closure pending.

## RBG-S22E — Bounded Students service separation
Students Directory now owns the original list projection and student-profile record construction with local helper inputs. Public OwnerStudents service retains actual storage orchestration, shared identity creation, allocation, lookup, notice/checkout and seed behavior; existing auth and seed paths, routes and consumers remain unchanged. Internal source separation only; public-path consumer closure and complete qualification pending.
