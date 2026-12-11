# Manager compliance E.01 — completed pinned consumer inventory

## Evidence pins
Audited commit e2406f6b88d134d0c06522fbe0c362179c44d087; tree 7cb46bcdb4a6451d9b74c12559ee9d7b7f86d762. Audit tooling commit 283731c3a4907d6a15c6817fc371e0fb7cd526e4. Branch gpt_manager_restructure_batchwise. GitHub Actions run 48791516175, job 150005530141 completed successfully; pinned checkout, npm ci --ignore-scripts, graph scan, artifact upload all passed. [Run](https://github.com/apanaTimeWeb/Pg-Management/actions/runs/48791516175). The separate ordinary CI workflow is not this audit and a successful graph scan is not a successful application build.

Artifact 16526195816 (manager-consumer-inventory-e2406f6): ZIP size 116702 bytes; sha256 fe38bb39d76deef892fa13a208631500748ff2a0720eb9effafe7be51ddd49e2. Downloaded archive, verified digest against Actions metadata, read JSON (1488647 bytes), independently recomputed all 45 direct and reverse transitive lists from 2886 graph edges; all matched. Full source inventory contains 2147 unique paths with blob IDs. Artifact retention expires 2027-01-10; the direct consumer index below is permanent. [Artifact](https://github.com/apanaTimeWeb/Pg-Management/actions/runs/48791516175/artifacts/16526195816). All 45 target blob IDs cross-checked against independently retrieved pinned recursive tree.

## Scope and verified metrics
- 2794/2794 tracked blobs hash-verified by runner, 2793 text blobs scanned for target stems, one non-text blob excluded from textual scanning.
- 2147/2147 tracked JS/TS-family source files parsed with locked TypeScript 5.9.3; zero parse diagnostics. 406 Manager sources at pin.
- 2886 resolved tracked local-reference edges across repository. 194 direct target reference edges (98 infrastructure, 96 URL configs); 89 unique direct consumer files (60 infrastructure, 36 URL configs, overlaps). 132 unique reverse-transitive consumer files across all 45 targets. No direct or reverse-transitive target consumer outside Manager in this graph. Counts include import/type/mock/re-export edge occurrences, not unique runtime call sites.
- 33 unique additional source stem-match candidates directly read from pin in three groups; 52 other raw-only candidate files in artifact are all Markdown, not executable source paths. Markdown references remain documentation-update candidates. Zero raw-only JS/TS candidates for all 28 dotted configs.
- 3 unresolved local paths: OwnerFood in ManagerApi line 5; admin accommodation E2E locales en.json and hi.json lines 2/3. All previously reported in baseline CI. No repair.
- One computed-reference candidate: Student dashboard useStudentDashboard.ts:40, import('@/app/frontend_student/student_lib/student_api/StudentAuth' as any). Direct source review resolves the wrapped literal to StudentAuth, not a Manager target. Its callback calls api.managerEnquiries.create via mod.api || mod.authApi || mod, but StudentAuth exports authApi and does not import Manager services. This is an existing unresolved semantic call contract, not evidence of a Manager module import. Do not fix.
- Other raw-only candidate categories reviewed: property context comments; similarly named ManagerAuthLogin/FirstLogin components; useManagerSession substring; aggregate api.managerCheckin, api.managerDashboard, api.managerEnquiries and api.managerOperations member accesses; OwnerOperations defines its own managerOperationsApi. These are not additional direct import paths. Aggregate member use matters for ownership: check-in consumes enquiries; finance fees/expenses and rooms use operations.listStudents; directory and attendance use student/attendance operations; complaints, gate logs and inventory use operations methods. ManagerDashboard hook uses dashboard aggregate plus direct Meals import. Preserve all shared identities and contracts.

## Ownership decisions and closure limits
All 45 targets now have an exhaustive *tracked JS/TS literal-module graph* for the audited pin, supplemented by direct review of the one nonliteral candidate and all 33 raw-only source matches. This is not certification of arbitrary runtime loading, generated/untracked code, external consumers, package exports or all semantic aggregate member flows. Module graph reachability is conservative, not proof each caller uses every member. No cross-role incoming graph edges does not imply no cross-role outgoing dependencies: ManagerApi imports Owner and Staff business services; password modal imports shared LoginAuth/LoginSession; dashboard/operations depend on OwnerFinance. Full firewall and semantic portability remain unverified.

- ManagerAddStudentModal and ManagerGuards have zero incoming module references and zero raw-only source matches; retain for now. No automatic deletion or designation as dead code based on static results.
- ManagerLayout, layout constants, property context, guard, session/hook and pagination are host/plumbing candidates; retain until semantic boundary validation; ForcePasswordChangeModal remains host integrated.
- ManagerAuth, Meals, Checkin, Dashboard, Enquiries and Operations are business services with aggregate reachability and cross-feature contracts. Use actual direct and aggregate member consumers; no relocation or decomposition in E.01.
- 28 configs: all direct consumers identified in 36 files; no non-Manager direct references or raw-only source hits. E.03 can plan bounded mechanical rename/placement groups, with fresh pin/tree diff, exact original values and bindings, documentation updates, compiler/test delta verification. No new route or facade.
- Existing D.2 baseline defects and five newly surfaced complaints diagnostics/582 added lint warnings remain untouched.

## Permanent 45-target index
Paths relative to src/app/frontend_manager/ unless explicitly absolute repository path. Direct edge count includes duplicate imports from a single source; transitive count excludes target itself. Every recorded direct consumer includes pinned file, line and reference kind.

| Target | Direct edges | Unique direct files | Reverse-transitive files | Raw-only source matches | Raw-only other matches |
|---|---:|---:|---:|---:|---:|
| manager_admissions/admissions_applications/config/manager_admissions_applications.url_config.ts | 5 | 5 | 7 | 0 | 1 |
| manager_admissions/admissions_enquiries/config/manager_admissions_enquiries.url_config.ts | 5 | 5 | 9 | 0 | 1 |
| manager_auth/auth_first_login/config/manager_auth_first_login.url_config.ts | 1 | 1 | 2 | 0 | 1 |
| manager_auth/auth_login/config/manager_auth_login.url_config.ts | 3 | 3 | 5 | 0 | 1 |
| manager_broadcasts/broadcasts_announcements/config/manager_broadcasts_announcements.url_config.ts | 3 | 3 | 5 | 0 | 1 |
| manager_complaints/complaints_cases/config/manager_complaints_cases.url_config.ts | 3 | 3 | 5 | 0 | 2 |
| manager_components/ManagerAddStudentModal.tsx | 0 | 0 | 0 | 0 | 3 |
| manager_components/ManagerForcePasswordChangeModal.tsx | 1 | 1 | 2 | 0 | 2 |
| manager_components/ManagerLayout.tsx | 1 | 1 | 1 | 0 | 2 |
| manager_components/ManagerLayout_constants.ts | 1 | 1 | 2 | 0 | 1 |
| manager_components/ManagerPropertyContext.tsx | 28 | 28 | 65 | 4 | 8 |
| manager_components/ManagerRequireManager.tsx | 1 | 1 | 1 | 0 | 7 |
| manager_components/manager_hooks/useManagerSession.ts | 9 | 9 | 18 | 0 | 4 |
| manager_components/manager_hooks/useManagerUrlPagination.ts | 6 | 6 | 15 | 0 | 2 |
| manager_daily_operations/daily_operations_checklist/config/manager_daily_operations_checklist.url_config.ts | 3 | 3 | 5 | 0 | 1 |
| manager_dashboard/dashboard_activity_history/config/manager_dashboard_activity_history.url_config.ts | 3 | 3 | 5 | 0 | 1 |
| manager_dashboard/dashboard_overview/config/manager_dashboard_overview.url_config.ts | 5 | 5 | 8 | 0 | 1 |
| manager_dashboard/dashboard_reports/config/manager_dashboard_reports.url_config.ts | 3 | 3 | 5 | 0 | 1 |
| manager_finance/finance_expenses/config/manager_finance_expenses.url_config.ts | 4 | 4 | 6 | 0 | 2 |
| manager_finance/finance_fees/config/manager_finance_fees.url_config.ts | 4 | 4 | 6 | 0 | 2 |
| manager_food/food_execution/config/manager_food_execution.url_config.ts | 3 | 3 | 5 | 0 | 2 |
| manager_gate_logs/gate_logs_register/config/manager_gate_logs_register.url_config.ts | 3 | 3 | 5 | 0 | 2 |
| manager_housekeeping/housekeeping_tasks/config/manager_housekeeping_tasks.url_config.ts | 3 | 3 | 5 | 0 | 2 |
| manager_inventory/inventory_items/config/manager_inventory_items.url_config.ts | 4 | 4 | 6 | 0 | 2 |
| manager_lib/manager_api/ManagerApi.ts | 25 | 25 | 90 | 0 | 26 |
| manager_lib/manager_api/ManagerAuth.ts | 1 | 1 | 91 | 8 | 7 |
| manager_lib/manager_api/ManagerMeals.ts | 5 | 4 | 96 | 0 | 4 |
| manager_lib/manager_api/managerCheckin.ts | 1 | 1 | 91 | 2 | 5 |
| manager_lib/manager_api/managerDashboard.ts | 1 | 1 | 91 | 1 | 2 |
| manager_lib/manager_api/managerEnquiries.ts | 8 | 8 | 96 | 2 | 5 |
| manager_lib/manager_api/managerOperations.ts | 1 | 1 | 91 | 14 | 13 |
| manager_lib/manager_auth/ManagerGuards.ts | 0 | 0 | 0 | 0 | 4 |
| manager_lib/manager_auth/ManagerSession.ts | 9 | 9 | 77 | 8 | 7 |
| manager_maintenance/maintenance_repairs/config/manager_maintenance_repairs.url_config.ts | 3 | 3 | 5 | 0 | 2 |
| manager_notifications/notifications_inbox/config/manager_notifications_inbox.url_config.ts | 3 | 3 | 5 | 0 | 1 |
| manager_profile/profile_account/config/manager_profile_account.url_config.ts | 4 | 4 | 5 | 0 | 1 |
| manager_rooms/rooms_management/config/manager_rooms_management.url_config.ts | 6 | 6 | 9 | 0 | 2 |
| manager_settings/settings_configuration/config/manager_settings_configuration.url_config.ts | 2 | 2 | 2 | 0 | 1 |
| manager_staff/staff_directory/config/manager_staff_directory.url_config.ts | 3 | 3 | 5 | 0 | 2 |
| manager_students/students_attendance/config/manager_students_attendance.url_config.ts | 3 | 3 | 5 | 0 | 2 |
| manager_students/students_check_in/config/manager_students_check_in.url_config.ts | 3 | 3 | 5 | 0 | 2 |
| manager_students/students_directory/config/manager_students_directory.url_config.ts | 5 | 5 | 8 | 0 | 2 |
| manager_students/students_documents/config/manager_students_documents.url_config.ts | 3 | 3 | 5 | 0 | 2 |
| manager_students/students_leaves/config/manager_students_leaves.url_config.ts | 3 | 3 | 5 | 0 | 2 |
| manager_visitors/visitors_register/config/manager_visitors_register.url_config.ts | 3 | 3 | 5 | 0 | 2 |

### manager_admissions/admissions_applications/config/manager_admissions_applications.url_config.ts
Blob: c7364e91df43e6e083c4145d0b1f6e4565a60572
- manager_admissions/admissions_applications/page.tsx:2 (import)
- manager_admissions/layout.tsx:7 (import)
- manager_admissions/page.tsx:3 (import)
- manager_components/ManagerLayout_constants.ts:22 (import)
- manager_url_config.ts:24 (import)

### manager_admissions/admissions_enquiries/config/manager_admissions_enquiries.url_config.ts
Blob: bfdcccef6a9e49f0d3b6bda33e3131f2f0bdea1d
- manager_admissions/admissions_enquiries/hooks/useManagerAdmissionsEnquiries.ts:7 (import)
- manager_admissions/layout.tsx:6 (import)
- manager_admissions/page.tsx:2 (import)
- manager_components/ManagerLayout_constants.ts:21 (import)
- manager_url_config.ts:23 (import)

### manager_auth/auth_first_login/config/manager_auth_first_login.url_config.ts
Blob: 14957e8bdd9e09c758137f86550e4ff654bf6662
- manager_auth/auth_first_login/components/ManagerAuthFirstLoginMain.tsx:8 (import)

### manager_auth/auth_login/config/manager_auth_login.url_config.ts
Blob: 396109debc820a1c2849630e13abdc436b5f38c0
- manager_auth/auth_login/components/ManagerAuthLoginMain.tsx:8 (import)
- manager_components/ManagerRequireManager.tsx:7 (import)
- manager_url_config.ts:1 (import)

### manager_broadcasts/broadcasts_announcements/config/manager_broadcasts_announcements.url_config.ts
Blob: fbf6ae131c3bb18d3cb38b25bca16d97688ca02f
- manager_broadcasts/page.tsx:2 (import)
- manager_components/ManagerLayout_constants.ts:2 (import)
- manager_url_config.ts:4 (import)

### manager_complaints/complaints_cases/config/manager_complaints_cases.url_config.ts
Blob: 448cff600fb32366efa0a973375a39988292d23e
- manager_complaints/page.tsx:2 (import)
- manager_components/ManagerLayout_constants.ts:12 (import)
- manager_url_config.ts:14 (import)

### manager_components/ManagerAddStudentModal.tsx
Blob: c89d2f9aabd6d0774f9959b9592445645d394a5a
- No resolved direct consumer.

### manager_components/ManagerForcePasswordChangeModal.tsx
Blob: dffdf4224794a6bb46b022cdd48c717a2234417a
- manager_components/ManagerLayout.tsx:18 (import)

### manager_components/ManagerLayout.tsx
Blob: 7f23777b8e376648f712edce93ef690fe9c8cf16
- layout.tsx:4 (import)

### manager_components/ManagerLayout_constants.ts
Blob: 6006b6ec49d8a6c8287bca8869880ea3f11fcb61
- manager_components/ManagerLayout.tsx:12 (import)

### manager_components/ManagerPropertyContext.tsx
Blob: 3d5332caf37ea1db1333fa6fbed1437718f6489e
- layout.tsx:3 (import)
- manager_admissions/admissions_applications/components/ManagerAdmissionsApplicationsMain.tsx:6 (import)
- manager_admissions/admissions_enquiries/components/ManagerAdmissionsEnquiriesMain.tsx:6 (import)
- manager_broadcasts/broadcasts_announcements/hooks/useManagerBroadcastsAnnouncements.ts:3 (import)
- manager_complaints/complaints_cases/components/ManagerComplaintsCasesDetailMain.tsx:11 (import)
- manager_complaints/complaints_cases/components/ManagerComplaintsCasesMain.tsx:15 (import)
- manager_components/ManagerLayout.tsx:16 (import)
- manager_daily_operations/daily_operations_checklist/hooks/useManagerDailyOperationsChecklist.ts:3 (import)
- manager_dashboard/dashboard_overview/hooks/useManagerDashboardOverview.ts:8 (import)
- manager_dashboard/dashboard_reports/hooks/useManagerDashboardReports.ts:2 (import)
- manager_finance/finance_expenses/components/ManagerFinanceExpensesMain.tsx:6 (import)
- manager_finance/finance_fees/hooks/useManagerFinanceFees.ts:4 (import)
- manager_food/food_execution/hooks/useManagerFoodExecutionMenu.ts:9 (import)
- manager_gate_logs/gate_logs_register/hooks/useManagerGateLogsRegister.ts:10 (import)
- manager_housekeeping/housekeeping_tasks/components/ManagerHousekeepingTasksMain.tsx:4 (import)
- manager_housekeeping/housekeeping_tasks/hooks/useManagerHousekeepingTasks.ts:3 (import)
- manager_inventory/inventory_items/components/ManagerInventoryItemsMain.tsx:11 (import)
- manager_maintenance/maintenance_repairs/hooks/useManagerMaintenanceRepairs.ts:3 (import)
- manager_notifications/notifications_inbox/hooks/useManagerNotificationsInbox.ts:3 (import)
- manager_rooms/rooms_management/components/ManagerRoomsManagementMain.tsx:4 (import)
- manager_settings/settings_configuration/hooks/useManagerSettingsConfiguration.ts:3 (import)
- manager_staff/staff_directory/hooks/useManagerStaffDirectory.ts:3 (import)
- manager_students/students_attendance/components/ManagerStudentsAttendanceMain.tsx:10 (import)
- manager_students/students_directory/components/ManagerStudentsDirectoryMain.tsx:11 (import)
- manager_students/students_documents/hooks/useManagerStudentsDocuments.ts:2 (import)
- manager_students/students_leaves/components/ManagerStudentsLeavesMain.tsx:11 (import)
- manager_students/students_leaves/components/views/ManagerStudentsLeavesLegacyMain.tsx:4 (import)
- manager_visitors/visitors_register/hooks/useManagerVisitorsRegister.ts:3 (import)
Raw-only source candidates:
- src/app/frontend_manager/manager_admissions/admissions_enquiries/hooks/useManagerAdmissionsEnquiries.ts
- src/app/frontend_manager/manager_complaints/complaints_cases/hooks/useManagerComplaintsCases.ts
- src/app/frontend_manager/manager_inventory/inventory_items/hooks/useManagerInventoryItems.ts
- src/app/frontend_manager/manager_students/students_attendance/hooks/useManagerStudentsAttendanceData.ts

### manager_components/ManagerRequireManager.tsx
Blob: 28c8c8e1be4972b0bb672df886fe2d30b1fd3338
- layout.tsx:2 (import)

### manager_components/manager_hooks/useManagerSession.ts
Blob: 0fa710caa34bf6436900fb8fc5e6c04dc3b6e4dc
- manager_admissions/admissions_enquiries/components/ManagerAdmissionsEnquiriesMain.tsx:7 (import)
- manager_complaints/complaints_cases/components/ManagerComplaintsCasesDetailMain.tsx:10 (import)
- manager_components/ManagerAddStudentModal.tsx:8 (import)
- manager_components/ManagerLayout.tsx:15 (import)
- manager_finance/finance_expenses/components/ManagerFinanceExpensesMain.tsx:7 (import)
- manager_finance/finance_fees/hooks/useManagerFinanceFees.ts:5 (import)
- manager_gate_logs/gate_logs_register/hooks/useManagerGateLogsRegister.ts:11 (import)
- manager_settings/settings_configuration/hooks/useManagerSettingsConfiguration.ts:4 (import)
- manager_students/students_directory/components/ManagerStudentsDirectoryDetailMain.tsx:11 (import)

### manager_components/manager_hooks/useManagerUrlPagination.ts
Blob: c656f430cf938d9bed6cffe6a2ccdcfabc35da46
- manager_admissions/admissions_enquiries/hooks/useManagerAdmissionsEnquiries.ts:9 (import)
- manager_complaints/complaints_cases/hooks/useManagerComplaintsCases.ts:12 (import)
- manager_finance/finance_expenses/hooks/useManagerFinanceExpenses.ts:6 (import)
- manager_finance/finance_fees/hooks/useManagerFinanceFees.ts:6 (import)
- manager_gate_logs/gate_logs_register/hooks/useManagerGateLogsRegister.ts:5 (import)
- manager_inventory/inventory_items/hooks/useManagerInventoryItems.ts:7 (import)

### manager_daily_operations/daily_operations_checklist/config/manager_daily_operations_checklist.url_config.ts
Blob: bc74e167d4f831da663d8419ad53a0d0c51352cf
- manager_components/ManagerLayout_constants.ts:9 (import)
- manager_daily_operations/page.tsx:2 (import)
- manager_url_config.ts:11 (import)

### manager_dashboard/dashboard_activity_history/config/manager_dashboard_activity_history.url_config.ts
Blob: 0979974992dc156d5080b48e95fa9eccfe1e7691
- manager_components/ManagerLayout_constants.ts:25 (import)
- manager_dashboard/layout.tsx:8 (import)
- manager_url_config.ts:27 (import)

### manager_dashboard/dashboard_overview/config/manager_dashboard_overview.url_config.ts
Blob: 6e9a79706f50bd24a1eae8b1dab1a5579be63254
- manager_components/ManagerLayout_constants.ts:23 (import)
- manager_dashboard/dashboard_overview/components/ManagerDashboardOverviewMain.tsx:10 (import)
- manager_dashboard/layout.tsx:6 (import)
- manager_dashboard/page.tsx:2 (import)
- manager_url_config.ts:25 (import)

### manager_dashboard/dashboard_reports/config/manager_dashboard_reports.url_config.ts
Blob: 5b9064d9f345c30a705d04a4fd1f12f56a999f52
- manager_components/ManagerLayout_constants.ts:24 (import)
- manager_dashboard/layout.tsx:7 (import)
- manager_url_config.ts:26 (import)

### manager_finance/finance_expenses/config/manager_finance_expenses.url_config.ts
Blob: aed3fd5d9d444c33fb8c717e7b9e9fd6d324e7f3
- manager_components/ManagerLayout_constants.ts:14 (import)
- manager_finance/layout.tsx:6 (import)
- manager_finance/page.tsx:3 (import)
- manager_url_config.ts:16 (import)

### manager_finance/finance_fees/config/manager_finance_fees.url_config.ts
Blob: 4d058274b8f9ed0f2c161408d7542b7cde27429a
- manager_components/ManagerLayout_constants.ts:13 (import)
- manager_finance/layout.tsx:5 (import)
- manager_finance/page.tsx:2 (import)
- manager_url_config.ts:15 (import)

### manager_food/food_execution/config/manager_food_execution.url_config.ts
Blob: 790d0a90e7dc495fcc5a8e2affbffcfe0072541f
- manager_components/ManagerLayout_constants.ts:6 (import)
- manager_food/page.tsx:2 (import)
- manager_url_config.ts:8 (import)

### manager_gate_logs/gate_logs_register/config/manager_gate_logs_register.url_config.ts
Blob: 0edf9c4b555612565a600d68405bc7c4c57fadf5
- manager_components/ManagerLayout_constants.ts:8 (import)
- manager_gate_logs/page.tsx:2 (import)
- manager_url_config.ts:10 (import)

### manager_housekeeping/housekeeping_tasks/config/manager_housekeeping_tasks.url_config.ts
Blob: 7bb0a45b9462d911975a34eab0987db474e53347
- manager_components/ManagerLayout_constants.ts:10 (import)
- manager_housekeeping/page.tsx:2 (import)
- manager_url_config.ts:12 (import)

### manager_inventory/inventory_items/config/manager_inventory_items.url_config.ts
Blob: 251cc30f6e8ab18eca1c424b4143f6ed6c74e7f1
- manager_components/ManagerLayout_constants.ts:5 (import)
- manager_dashboard/dashboard_overview/components/ManagerDashboardOverviewKitchenAlerts.tsx:4 (import)
- manager_inventory/page.tsx:2 (import)
- manager_url_config.ts:7 (import)

### manager_lib/manager_api/ManagerApi.ts
Blob: 3b3c0af26473e77325e1a2c6b6a4b4e15130edf1
- manager_admissions/admissions_applications/hooks/useManagerAdmissionsApplications.ts:2 (import)
- manager_admissions/admissions_enquiries/hooks/useManagerAdmissionsEnquiries.ts:10 (import)
- manager_auth/auth_first_login/components/ManagerAuthFirstLoginMain.tsx:10 (import)
- manager_auth/auth_login/components/ManagerAuthLoginMain.tsx:10 (import)
- manager_complaints/complaints_cases/components/ManagerComplaintsCasesDetailMain.tsx:9 (import)
- manager_complaints/complaints_cases/components/ManagerComplaintsCasesMain.tsx:16 (import)
- manager_complaints/complaints_cases/hooks/useManagerComplaintsCases.ts:13 (import)
- manager_components/ManagerAddStudentModal.tsx:7 (import)
- manager_components/ManagerPropertyContext.tsx:6 (import)
- manager_dashboard/dashboard_overview/hooks/useManagerDashboardOverview.ts:6 (import)
- manager_finance/finance_expenses/api/manager_finance_expenses.api.ts:2 (import)
- manager_finance/finance_fees/api/manager_finance_fees.api.ts:2 (import)
- manager_food/food_execution/hooks/useManagerFoodExecutionMenu.ts:8 (import)
- manager_gate_logs/gate_logs_register/hooks/useManagerGateLogsRegister.ts:9 (import)
- manager_housekeeping/housekeeping_tasks/components/ManagerHousekeepingTasksMain.tsx:6 (import)
- manager_inventory/inventory_items/components/views/ManagerInventoryItemsAlerts.tsx:5 (import)
- manager_inventory/inventory_items/hooks/useManagerInventoryItems.ts:8 (import)
- manager_rooms/rooms_management/api/manager_rooms_management.api.ts:2 (import)
- manager_students/students_attendance/hooks/useManagerStudentsAttendance.ts:4 (import)
- manager_students/students_attendance/hooks/useManagerStudentsAttendanceActions.ts:5 (import)
- manager_students/students_attendance/hooks/useManagerStudentsAttendanceData.ts:7 (import)
- manager_students/students_check_in/hooks/useManagerStudentsCheckInData.ts:8 (import)
- manager_students/students_check_in/hooks/useManagerStudentsCheckInForm.ts:11 (import)
- manager_students/students_directory/components/ManagerStudentsDirectoryDetailMain.tsx:10 (import)
- manager_students/students_directory/hooks/useManagerStudentsDirectory.ts:2 (import)

### manager_lib/manager_api/ManagerAuth.ts
Blob: 07d11e863fcfb0f7ef4b40c70df59929b9f8e93f
- manager_lib/manager_api/ManagerApi.ts:14 (import)
Raw-only source candidates:
- src/app/frontend_manager/manager_auth/auth_first_login/components/ManagerAuthFirstLoginForm.tsx
- src/app/frontend_manager/manager_auth/auth_first_login/components/ManagerAuthFirstLoginHero.tsx
- src/app/frontend_manager/manager_auth/auth_first_login/components/ManagerAuthFirstLoginMain.tsx
- src/app/frontend_manager/manager_auth/auth_login/components/ManagerAuthLoginForm.tsx
- src/app/frontend_manager/manager_auth/auth_login/components/ManagerAuthLoginHero.tsx
- src/app/frontend_manager/manager_auth/auth_login/components/ManagerAuthLoginMain.tsx
- src/app/frontend_manager/manager_first_login/page.tsx
- src/app/frontend_manager/manager_login/page.tsx

### manager_lib/manager_api/ManagerMeals.ts
Blob: 8f3a47924cfe99c66bd482a21c58f36b456a3352
- manager_dashboard/dashboard_overview/components/ManagerDashboardOverviewMealAlerts.tsx:5 (import)
- manager_dashboard/dashboard_overview/hooks/useManagerDashboardOverview.ts:10 (import)
- manager_dashboard/dashboard_overview/hooks/useManagerDashboardOverview.ts:13 (import)
- manager_dashboard/dashboard_overview/types/ManagerDashboardOverview.types.ts:2 (import)
- manager_lib/manager_api/ManagerApi.ts:11 (import)

### manager_lib/manager_api/managerCheckin.ts
Blob: c75cb6a8304ace52ccd5b122e500a0ce61c59e48
- manager_lib/manager_api/ManagerApi.ts:10 (import)
Raw-only source candidates:
- src/app/frontend_manager/manager_students/students_check_in/hooks/useManagerStudentsCheckInData.ts
- src/app/frontend_manager/manager_students/students_check_in/hooks/useManagerStudentsCheckInForm.ts

### manager_lib/manager_api/managerDashboard.ts
Blob: 0cd9db9c38d309fa30a32db02e8e98320ef114a7
- manager_lib/manager_api/ManagerApi.ts:13 (import)
Raw-only source candidates:
- src/app/frontend_manager/manager_dashboard/dashboard_overview/hooks/useManagerDashboardOverview.ts

### manager_lib/manager_api/managerEnquiries.ts
Blob: 124e4dccf9a2846c5d7e39cdec2f591047b40a12
- manager_admissions/admissions_enquiries/components/ManagerAdmissionsEnquiriesKanban.tsx:5 (import)
- manager_admissions/admissions_enquiries/components/ManagerAdmissionsEnquiriesLost.tsx:7 (import)
- manager_admissions/admissions_enquiries/components/ManagerAdmissionsEnquiriesMain.tsx:13 (import)
- manager_admissions/admissions_enquiries/components/modals/ManagerAdmissionsEnquiriesModals.tsx:5 (import)
- manager_admissions/admissions_enquiries/hooks/useManagerAdmissionsEnquiries.ts:12 (import)
- manager_admissions/admissions_enquiries/types/ManagerAdmissionsEnquiries.types.ts:1 (import)
- manager_lib/manager_api/ManagerApi.ts:9 (import)
- manager_lib/manager_api/managerCheckin.ts:10 (import)
Raw-only source candidates:
- src/app/frontend_manager/manager_students/students_check_in/hooks/useManagerStudentsCheckInData.ts
- src/app/frontend_student/student_dashboard/student_dashboard_hooks/useStudentDashboard.ts

### manager_lib/manager_api/managerOperations.ts
Blob: d1bf82e3f07b182ac50db3483aa52ef10d1dee98
- manager_lib/manager_api/ManagerApi.ts:12 (import)
Raw-only source candidates:
- src/app/frontend_manager/manager_complaints/complaints_cases/components/ManagerComplaintsCasesDetailMain.tsx
- src/app/frontend_manager/manager_complaints/complaints_cases/components/ManagerComplaintsCasesMain.tsx
- src/app/frontend_manager/manager_complaints/complaints_cases/hooks/useManagerComplaintsCases.ts
- src/app/frontend_manager/manager_finance/finance_expenses/api/manager_finance_expenses.api.ts
- src/app/frontend_manager/manager_finance/finance_fees/api/manager_finance_fees.api.ts
- src/app/frontend_manager/manager_gate_logs/gate_logs_register/hooks/useManagerGateLogsRegister.ts
- src/app/frontend_manager/manager_inventory/inventory_items/components/views/ManagerInventoryItemsAlerts.tsx
- src/app/frontend_manager/manager_inventory/inventory_items/hooks/useManagerInventoryItems.ts
- src/app/frontend_manager/manager_rooms/rooms_management/api/manager_rooms_management.api.ts
- src/app/frontend_manager/manager_students/students_attendance/hooks/useManagerStudentsAttendance.ts
- src/app/frontend_manager/manager_students/students_attendance/hooks/useManagerStudentsAttendanceActions.ts
- src/app/frontend_manager/manager_students/students_attendance/hooks/useManagerStudentsAttendanceData.ts
- src/app/frontend_manager/manager_students/students_directory/hooks/useManagerStudentsDirectory.ts
- src/app/frontend_owner/owner_lib/owner_api/OwnerOperations.ts

### manager_lib/manager_auth/ManagerGuards.ts
Blob: 483b827f48c175879f5c5d57bcb57e07f259a201
- No resolved direct consumer.

### manager_lib/manager_auth/ManagerSession.ts
Blob: b5f98a0788e83e8b6f9ad6869c947f30c39510db
- manager_auth/auth_first_login/components/ManagerAuthFirstLoginMain.tsx:11 (import)
- manager_auth/auth_login/components/ManagerAuthLoginMain.tsx:11 (import)
- manager_components/ManagerLayout.tsx:14 (import)
- manager_components/ManagerPropertyContext.tsx:7 (import)
- manager_components/ManagerRequireManager.tsx:8 (import)
- manager_components/manager_hooks/useManagerSession.ts:9 (import)
- manager_dashboard/dashboard_overview/components/ManagerDashboardOverviewNoProperty.tsx:5 (import)
- manager_dashboard/dashboard_overview/hooks/useManagerDashboardOverview.ts:7 (import)
- manager_lib/manager_auth/ManagerGuards.ts:1 (import)
Raw-only source candidates:
- src/app/frontend_manager/manager_admissions/admissions_enquiries/components/ManagerAdmissionsEnquiriesMain.tsx
- src/app/frontend_manager/manager_complaints/complaints_cases/components/ManagerComplaintsCasesDetailMain.tsx
- src/app/frontend_manager/manager_components/ManagerAddStudentModal.tsx
- src/app/frontend_manager/manager_finance/finance_expenses/components/ManagerFinanceExpensesMain.tsx
- src/app/frontend_manager/manager_finance/finance_fees/hooks/useManagerFinanceFees.ts
- src/app/frontend_manager/manager_gate_logs/gate_logs_register/hooks/useManagerGateLogsRegister.ts
- src/app/frontend_manager/manager_settings/settings_configuration/hooks/useManagerSettingsConfiguration.ts
- src/app/frontend_manager/manager_students/students_directory/components/ManagerStudentsDirectoryDetailMain.tsx

### manager_maintenance/maintenance_repairs/config/manager_maintenance_repairs.url_config.ts
Blob: 29523877cb35caf60720aa3badd7c611cc753ec9
- manager_components/ManagerLayout_constants.ts:11 (import)
- manager_maintenance/page.tsx:2 (import)
- manager_url_config.ts:13 (import)

### manager_notifications/notifications_inbox/config/manager_notifications_inbox.url_config.ts
Blob: 47cd362b41e64e00ac798f6cbd370b8927c1aab2
- manager_components/ManagerLayout_constants.ts:3 (import)
- manager_notifications/page.tsx:2 (import)
- manager_url_config.ts:5 (import)

### manager_profile/profile_account/config/manager_profile_account.url_config.ts
Blob: 0dbf774657b2baed99b40a02ef36cc21e36cae24
- manager_components/ManagerLayout.tsx:6 (import)
- manager_components/ManagerLayout_constants.ts:1 (import)
- manager_profile/page.tsx:2 (import)
- manager_url_config.ts:2 (import)

### manager_rooms/rooms_management/config/manager_rooms_management.url_config.ts
Blob: c462a996ff7b69d25269fbd90bb86908f79b51d2
- manager_components/ManagerLayout_constants.ts:15 (import)
- manager_rooms/layout.tsx:6 (import)
- manager_rooms/page.tsx:2 (import)
- manager_rooms/rooms_management/components/ManagerRoomsManagementMain.tsx:6 (import)
- manager_rooms/rooms_management/components/views/ManagerRoomsManagementTable.tsx:5 (import)
- manager_url_config.ts:17 (import)

### manager_settings/settings_configuration/config/manager_settings_configuration.url_config.ts
Blob: 574aff5929a50d99d51791ee0ad432912b42a05d
- manager_settings/page.tsx:2 (import)
- manager_url_config.ts:3 (import)

### manager_staff/staff_directory/config/manager_staff_directory.url_config.ts
Blob: e08d9abf06a1416d44ae57519ca0e02789014af6
- manager_components/ManagerLayout_constants.ts:4 (import)
- manager_staff/page.tsx:2 (import)
- manager_url_config.ts:6 (import)

### manager_students/students_attendance/config/manager_students_attendance.url_config.ts
Blob: cb2036c40d4d8fc084972a4879c153117f7d308d
- manager_components/ManagerLayout_constants.ts:18 (import)
- manager_students/layout.tsx:7 (import)
- manager_url_config.ts:20 (import)

### manager_students/students_check_in/config/manager_students_check_in.url_config.ts
Blob: 99befdc0de3be197b3f8d009cc6dd2eeefcd2aad
- manager_components/ManagerLayout_constants.ts:17 (import)
- manager_students/layout.tsx:6 (import)
- manager_url_config.ts:19 (import)

### manager_students/students_directory/config/manager_students_directory.url_config.ts
Blob: 0b21bece4555e057b40723785b35b1edc66f5baf
- manager_components/ManagerLayout_constants.ts:16 (import)
- manager_students/layout.tsx:5 (import)
- manager_students/page.tsx:2 (import)
- manager_students/students_directory/components/ManagerStudentsDirectoryDetailMain.tsx:8 (import)
- manager_url_config.ts:18 (import)

### manager_students/students_documents/config/manager_students_documents.url_config.ts
Blob: 2055f3e500f45a224eda8ef7ba89a65557571fa1
- manager_components/ManagerLayout_constants.ts:20 (import)
- manager_students/layout.tsx:9 (import)
- manager_url_config.ts:22 (import)

### manager_students/students_leaves/config/manager_students_leaves.url_config.ts
Blob: 1ee222d5206a9a825202807bdff15592360ffe09
- manager_components/ManagerLayout_constants.ts:19 (import)
- manager_students/layout.tsx:8 (import)
- manager_url_config.ts:21 (import)

### manager_visitors/visitors_register/config/manager_visitors_register.url_config.ts
Blob: 255c73c2c3a1363f6c2e6f55e010f3b8f79d9a74
- manager_components/ManagerLayout_constants.ts:7 (import)
- manager_url_config.ts:9 (import)
- manager_visitors/page.tsx:2 (import)

## Continuation
E.02a: review candidate ownership and orphaned components/guards; no deletion without semantic authorization. E.02b: reconcile low-coupling services only with explicit aggregate and cross-role contract preservation. E.02c: mixed operations/ManagerApi closure, no duplicate implementation. E.03: group 28 filename/placement migrations into small batches, update real consumers and docs, preserve exact bytes/exports/values. E.04: narrowly scoped type/lint regression remediation under separately authorized scope. F: final CI delta and architecture certification. E.01 did not change application source, existing workflows, dependencies, lockfiles, tests, routes or behavior.
