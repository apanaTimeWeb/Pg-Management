# Manager Students — Domain Map

Status: PARTIAL structural migration. Source commit 94fbcac2ba0a437c1616005c2fc432c4f0c5079e.

| Submodule | Source ownership |
|---|---|
| students_directory | Student Directory |
| students_check_in | Check-in / Check-out |
| students_attendance | Attendance |
| students_leaves | Leave / Outing |
| students_documents | Student Documents |

The domain shell owns five tabs and redirects the root to the directory while preserving query parameters. The five workflows have distinct navigation and lifecycles; internal wizard steps, detail views and filters remain inside their owning unit. Existing legacy URLs use Next redirects, including guarded student-detail alias. Shared Manager API remains outside this batch because it has consumers in other domains. No runtime or full rule compliance certification.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 3; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_students/students_attendance/manager_students_attendance_url_config.ts, src/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_url_config.ts, src/app/frontend_manager/manager_students/students_directory/manager_students_directory_url_config.ts, src/app/frontend_manager/manager_students/students_documents/manager_students_documents_url_config.ts, src/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_url_config.ts.
- Remaining suppression candidates: 0; UI token candidates: 0.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
