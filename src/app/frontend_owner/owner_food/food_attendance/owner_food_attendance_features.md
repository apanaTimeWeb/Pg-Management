# Owner Food Attendance — Feature Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE (RBG-S11C, Owner source scope).

## Purpose and routes
Student meal participation and opt-out sample UI. Canonical `/frontend_owner/owner_food/food_attendance` mounts the original standalone empty-state view (OwnerFoodAttendanceMain). Legacy `/frontend_owner/mess_food/attendance` redirects there preserving repeated and unrelated query values. The separate populated mixed `/frontend_owner/mess_food` Meal Attendance tab mounts OwnerFoodAttendancePanel at its existing composition boundary. Do not merge these distinct presentations.

## User flows and state
- Standalone heading, subtitle, New Record and No Records Found are unchanged; New Record has no handler.
- Mixed attendance panel preserves original search input, legend and four sample records in original order (101A, 101B, 102A, 103A). Breakfast/lunch/dinner statuses, red opt-out row and label, status colors and Edit Counts remain. Search is uncontrolled with no filtering logic; Edit Counts has no handler.
- Mixed Feedback tab retains complaints at the existing host and mounts OwnerFoodAttendanceOptOutPanel beside them. Original warning says 12 opt-outs; two examples show Full Day and Dinner Only. No new opt-out action or notification.
- Overview grid mounts OwnerFoodAttendanceKpis fragment at original adjacent card positions (82% Avg Attendance, 12 Meal Opt-Outs). These values and opt-out panel examples are independent static samples, not derived from the four table rows. Do not reconcile their sample discrepancies as part of structural work.
- Menu, Meals Planned and Food Complaints cards, default Menu tab, feedback complaint panel, food wastage and canonical kitchen stock composition remain unchanged.

## Component tree and ownership
Page -> Main (standalone empty). Mixed host -> Panel -> Filters + Table; host also mounts Kpis and OptOutPanel. Leaf-local constants own exact table fixtures and meal column sequence; types own record/status/meal key shape. Table uses typed property indexing instead of any; original status mapping and stable record IDs retained. No hooks or business state needed, no client directive on static leaf components. Host owns original active tab state and Menu modal composition; no cross-leaf business imports inside this leaf.

## API, permissions and dependencies
No consumed HTTP/storage service; empty API map. No real attendance/opt-out write, search filter, notifications or KPI calculations existed. React JSX, Next route handling, Lucide and inherited Owner shell/theme only. General Owner Attendance (student attendance marking and staff attendance monitoring, including OwnerAttendance service using STAFF_ATTENDANCE) is separate and remains unchanged. No verified backend aggregate contract inferred from names or global storage keys.

## Source verification scope
Targeted inspection of Owner general attendance, dashboard, seed, routing and service files found no additional Owner meal-attendance implementation in those sources. Not a repository-wide exhaustive scan. No runtime/build, backend integration, security, CI, standalone or visual qualification. Installed Next package guide not accessible through repository connector; existing route conventions followed. See _forbidden.md and _theme_contract.md.


## S11E3 — Final domain integration
Original standalone attendance route and populated sample preserved. Canonical overview mounts panel, Kpis and OptOutPanel at original boundaries; Feedback complaint panel is owned by complaints_tickets. General Owner Attendance unchanged. Source-only closure; runtime/backend qualification not performed.
