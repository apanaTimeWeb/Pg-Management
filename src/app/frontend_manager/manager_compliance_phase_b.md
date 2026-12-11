# Manager compliance B — bounded URL configuration reconciliation

Starting pin: 8fd49010e8471ed5cf294a7b106d0eec4d827538. Governing architecture and UI/UX rules and cumulative report are unchanged. Phase A retained shared services pending closure.

## Safe changes
- Normalize 13 existing feature-root page adapter imports of local dotted URL configs from relative paths to exact @/ paths. Each existing target resolved against complete pinned tree. Imported names, page paths, redirects, query assembly, ordering, and other code unchanged.
- ManagerRequireManager: use existing MANAGER_AUTH_LOGIN_ROUTES.legacy, .firstLogin, .dashboard in six existing literal occurrences. Values remain exactly /manager/login, /manager/first-login, /manager/dashboard. Existing pathname includes checks, condition order, role predicate, password-change flag, redirect calls, state transitions, and rendering unchanged. No repair of pre-existing pathname mismatch or new security functionality.
- manager_url_config.ts: use same existing auth config constant for LOGIN; literal value and all other registry values unchanged.
- Each changed source reconstructs exactly when imports and substitutions are reversed.

## Inventory and constraints
28 dotted feature URL config files and 9 underscore URL config files in current Manager tree. Dotted names and config/ placement remain non-compliant with exact required feature-root underscore convention. Existing shared registry and legacy files retained. All config consumers, external consumers, endpoint ownership and dynamic import closure NOT_VERIFIED. Do not rename or delete without actual target-branch closure; no new facades or duplicate files introduced. Staff attendance is source-only, mixed host, no invented route.
Canonical filename/placement and complete URL adoption remain pending. Build, browser and security checks NOT_VERIFIED; no new authorization or route behavior intended.

Dotted configuration inventory:
- manager_admissions/admissions_applications/config/manager_admissions_applications.url_config.ts
- manager_admissions/admissions_enquiries/config/manager_admissions_enquiries.url_config.ts
- manager_auth/auth_first_login/config/manager_auth_first_login.url_config.ts
- manager_auth/auth_login/config/manager_auth_login.url_config.ts
- manager_broadcasts/broadcasts_announcements/config/manager_broadcasts_announcements.url_config.ts
- manager_complaints/complaints_cases/config/manager_complaints_cases.url_config.ts
- manager_daily_operations/daily_operations_checklist/config/manager_daily_operations_checklist.url_config.ts
- manager_dashboard/dashboard_activity_history/config/manager_dashboard_activity_history.url_config.ts
- manager_dashboard/dashboard_overview/config/manager_dashboard_overview.url_config.ts
- manager_dashboard/dashboard_reports/config/manager_dashboard_reports.url_config.ts
- manager_finance/finance_expenses/config/manager_finance_expenses.url_config.ts
- manager_finance/finance_fees/config/manager_finance_fees.url_config.ts
- manager_food/food_execution/config/manager_food_execution.url_config.ts
- manager_gate_logs/gate_logs_register/config/manager_gate_logs_register.url_config.ts
- manager_housekeeping/housekeeping_tasks/config/manager_housekeeping_tasks.url_config.ts
- manager_inventory/inventory_items/config/manager_inventory_items.url_config.ts
- manager_maintenance/maintenance_repairs/config/manager_maintenance_repairs.url_config.ts
- manager_notifications/notifications_inbox/config/manager_notifications_inbox.url_config.ts
- manager_profile/profile_account/config/manager_profile_account.url_config.ts
- manager_rooms/rooms_management/config/manager_rooms_management.url_config.ts
- manager_settings/settings_configuration/config/manager_settings_configuration.url_config.ts
- manager_staff/staff_directory/config/manager_staff_directory.url_config.ts
- manager_students/students_attendance/config/manager_students_attendance.url_config.ts
- manager_students/students_check_in/config/manager_students_check_in.url_config.ts
- manager_students/students_directory/config/manager_students_directory.url_config.ts
- manager_students/students_documents/config/manager_students_documents.url_config.ts
- manager_students/students_leaves/config/manager_students_leaves.url_config.ts
- manager_visitors/visitors_register/config/manager_visitors_register.url_config.ts

Underscore configuration inventory:
- manager_broadcasts/ManagerBroadcasts_url_config.ts
- manager_complaints/ManagerComplaints_url_config.ts
- manager_first_login/ManagerFirstLogin_url_config.ts
- manager_food/ManagerFood_url_config.ts
- manager_gate_logs/ManagerGateLogs_url_config.ts
- manager_inventory/ManagerInventory_url_config.ts
- manager_login/ManagerLogin_url_config.ts
- manager_url_config.ts
- manager_visitors/ManagerVisitors_url_config.ts
