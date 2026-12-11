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
