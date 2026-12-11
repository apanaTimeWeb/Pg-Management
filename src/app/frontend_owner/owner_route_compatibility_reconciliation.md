# RBG-S23B — Owner route configuration, composition and navigation consumer reconciliation

Status: **PINNED ROUTE BODY COVERAGE COMPLETE ACROSS S23A/S23B; BOUNDED CALLER EVIDENCE; INBOUND CLOSURE NOT VERIFIED**.
Baseline commit `a4dadf631e61fbbfcac6abc0113db51f88e86d35`, tree `6ec341cd44e9255f776cee1f23d0e357794137d2`, branch gpt_superadmin_review. Source-only. This is historical documentation, not a new route registry or compatibility contract.

## Evidence and scope

Read S23A [inventory](owner_route_compatibility_inventory.md), committed [S19](owner_navigation/owner_navigation_features.md), [S20D1–D4](owner_auth/owner_auth_features.md), [S22X](owner_lib/owner_shared_service_closure_inventory.md), and root rulebook (self-containment, canonical ownership, no duplicate responsibility, routing-only configuration). S23A was a one-doc-only commit; all prior route sources remain identical. Current nontruncated recursive tree: 3,498 entries. New body evidence: 187 distinct pinned source paths, including 75 pages (23 remaining roots, 52 canonical leaves), 28 layouts, 39 URL configs, 10 remaining route helpers, six domain navigation sources and 29 selected other caller/adapter sources. The [source appendix](owner_route_compatibility_source_evidence.md) lists paths, matching tree blob SHAs and source-line excerpts. Excerpts are presentation-normalized, not byte-for-byte reconstructions; authoritative source remains original blob. One transient owner_reports/url_config.ts read failed; retry succeeded with matching SHA. An initial oversized tool batch exceeded call limit; smaller batches succeeded. All 187 appendix paths validated against the exact recursive tree before commit.

The cumulative coverage uses S23A's prior body reads for the other 37 pages, root layout and 28 URL configs, which are unchanged in this baseline. All 112 Owner pages, 29 layouts and 67 URL configs therefore have body inspection across the two passes, not 208 new reads in S23B. This is physical route and URL-config coverage, not an exhaustive scan of all components, tests, configurations, deployment routing or inbound references. No default-branch search. Complete pinned checkout/index remains unavailable; installed Next guides remain unavailable. No runtime/build/backend/security/CI verification.

## Canonical domain roots and query contracts

The following paths are relative to /frontend_owner/. Root destinations resolved from body reads plus pinned config chains. Direct redirects do not explicitly forward incoming searchParams. Query-bearing aliases and selected leaf behavior are preserved.

| Root | Target | Existing query handling |
|---|---|---|
| owner_accounting | owner_accounting/accounting_transactions | direct income |
| owner_admissions | owner_admissions/admissions_applications | direct |
| owner_attendance | owner_attendance/attendance_records?view=staff | direct staff, distinct from sidebar student default |
| owner_audit | owner_audit/audit_logs | serialize incoming query |
| owner_beds | owner_beds/beds_directory | direct |
| owner_billing | owner_billing/billing_rent | direct rent |
| owner_checkin_checkout | owner_checkin_checkout/checkin_checkout_records | direct |
| owner_complaints | owner_complaints/complaints_tickets?view=oversight | fixed view, retain unrelated query |
| owner_crm | owner_crm/crm_enquiries | direct |
| owner_documents | owner_documents/documents_directory | serialize incoming query |
| owner_leave_outing | owner_leave_outing/leave_outing_requests | direct |
| owner_notices | owner_notices/notices_announcements | serialize incoming query, stored not sample |
| owner_notifications | owner_notifications/notifications_inbox | serialize incoming query |
| owner_payroll | owner_payroll/payroll_disbursements | direct |
| owner_profile | owner_profile/profile_details | serialize incoming query |
| owner_reports | owner_reports/reports_business_intelligence | serialize incoming query, BI not sample analytics |
| owner_rooms | owner_rooms/rooms_directory | direct |
| owner_security_deposit | owner_security_deposit/security_deposit_records | direct |
| owner_settings | owner_settings/settings_configuration | serialize incoming query, operational not sample |
| owner_students | owner_students/students_directory | direct |
| owner_subscription | owner_subscription/subscription_plans | direct |
| owner_vendors | owner_vendors/vendors_directory | direct |
| owner_visitors | owner_visitors/visitors_register | direct |

S23A root/default and legacy mappings remain authoritative except classification refinement below. Domain roots owner_food, owner_inventory and owner_maintenance retain planner/items/management destinations; team root sets team view; property and staff roots direct. The ten newly read Food (attendance, meals, menu, domain), Inventory (damage/loss, items, stock in, stock out, domain), Notices helpers build URLSearchParams, append repeated array entries and defined scalars, omit undefined, append serialized suffix if nonempty. They remain separate scoped helpers; no deduplication into a role-wide utility. Complaint and Maintenance fixed-view helpers already read in S23A have distinct semantics; don't merge. Query-bearing page selection is not a new API: Attendance branches staff vs student; Check-in/checkout branches legacy checkin/checkout/history/transfers vs records; properties and rooms select overview vs directory; students select overview/status vs directory; staff selects team vs sample; Inventory items and low stock compose the same Main with distinct fixed view; maintenance preventive and profile pass selected view/tab; accounting/billing/admissions/beds pass existing resolved view. Exact casing, keys, query encodings and array handling remain untouched. No claims about runtime validation or every deeper component's filter behavior.

All 28 non-root layouts were read: either existing nav wrappers or pass-through children/fragment, without role provider changes. Six domain-navigation sources resolve existing Food, Inventory, Notices, Notifications and Reports links; Inventory Kitchen Stock remains a leaf in inventory, not moved to Food. Existing role navigation registry and active-state resolution unchanged. OwnerNavigationItem L28 pushes first subitem href, L38 direct Link; OwnerNavigationGroup L35–37 uses sub.href. Complaint query reader and special matching remain as S19/S23A, ordinary query-bearing child active matching not repaired.

## Source-backed callers and compatibility

- Dashboard config (owner_dashboard/dashboard_overview/config/owner_dashboard_overview.url_config.ts, bb3beaae679506cdb92296388dc795c669dd9324, L7–20) holds distinct executive/operational URLs, createProperty old physical adapter, complaints canonical query, historical dues/availableBeds/students/rent/accountsReports aliases and canonical sample notices, reports analytics, audit logs.
- Operational Dashboard Main L41,99,109,119,142–149 consumes those routes. CreateProperty goes through owner_properties/owner_create physical redirect; dues, availableBeds, students, rent and accountsReports through existing Next redirects to billing rent?view=dues, beds?view=Available, students?view=overview, billing rent, accounting transactions?view=reports respectively. 'Tax & Compliance' label links accountsReports, not tax leaf; preserve this historical behavior. 'Add Student' leads to overview, not a new create route. Executive View L49,52,134,195,202,209,218 consumes old enquiries/rent/dues/notice_period aliases and canonical complaints/audit; enquiries resolves CRM and notice_period preserves Notice%20Period. No new alias necessary.
- Property Details Main L42,65,90 returns to canonical directory; L163 owner_rooms root and L174,273 owner_team root resolve existing physical adapters. Room table L128 uses encoded detail(room.id); details Main L39,46,80,95 returns to room directory. Student Details Main L43,50,102 returns to student directory; L290 invoice.electricityBillImage is data-dependent href, not a verified internal route. Do not classify that computed URL as missing. S23A property/student directory callers remain valid.
- Staff TeamMain L78,99 uses canonical create; TeamCard L67 uses encoded member.user.id details; staff create/detail return to team view as in S23A. TeamQuery hook and sample table inspected, no direct navigation expression established. useOwnerStaffDirectoryCreate L57 selects managerLogin vs staffLogin; CreateSuccess L30 displays window.location.origin + successData.loginUrl and L43 links team. This establishes actual displayed handoff, not a click or actual login navigation. Manager/Staff physical login entries exist at /frontend_manager/manager_login and /frontend_staff/staff_login. /manager/login and /staff/login have no matching tracked page or configured redirect/rewrite; proxy publicPaths is not an alias. Preserve displayed strings, role selection and credential flow.
- Root landing page L36,166 links /owner-request (physical page); L40 /demo and L169 /login are actual literal links with no matching tracked page or configured alias in inspected tree/config. Root itself exists, so OwnerNavigationHost logout '/' has physical target. These are cross-role landing observations, not new Owner contract or authorization to fix. Unified login /frontend_login exists; prior S23A role-substituted Owner dashboard destination verified. Other computed values remain unverified.
- Retained existing named re-export adapters confirmed in old property/room/student/team component paths (appendix, explicit exports). They predate S23B; no new facade, re-export, duplicate implementation or deletion. Physical redirects not evidence that old component import paths are unused.

## Refined historical destination classification (supersedes only S23A exact-literal classification)

S23A listed /owner/properties/create as unresolved because no literal source or physical page. Current next.config.ts L64 explicitly declares /owner/properties/:id -> /frontend_owner/owner_properties/properties_directory/:id. Substituting id=create yields the existing static canonical create path. Thus this historical literal is **covered by existing parameterized redirect at source-pattern level**, not an actual missing destination and not a new alias. This is not runtime routing verification. /owner/properties and /owner/rooms base paths remain unmatched; /owner/team/create and /owner/team/:id remain historical without matching pattern. The three Owner authentication URLs remain unmatched as in ROUTE-01. /manager/login and /staff/login are actual handoff strings now supported by caller evidence; retain. Other S23A literal declarations are not all demonstrated navigation consumers. Actual data-derived IDs, query values and external/deployment routes remain unverified. All 60 S23A configured Owner destinations remain unchanged; physical match is not runtime success. No Next/proxy/middleware source changed.

## Retained blockers

- S20D4 OwnerAuth: complete exact-branch consumer prerequisite, six confirmed references, minimum ten physical paths with two auth docs (eleven with cumulative doc); unknown full impact. OwnerSession: minimum 33 reference paths plus add/delete = 35 before docs; 18 ceiling blocks direct move. OwnerGuards and legacy OwnerRequireOwner require independent exhaustive inbound closure. No deletion, duplication or path alias.
- S22X DEP-01–05, ROUTE-01, BEH-01–05 and EVID-01 remain open, with no repair. Provider/i18n/seed and shared services remain pinned. Existing public paths and all S07/S19/S20/S21/S22/S23A source preserved. No production qualification.
- No independently justified executable relocation: full route-body coverage does not establish safe removal of retained adapters. Documentation is the only structural change.

## Next justified batch

RBG-S23C — Exact-revision inbound route and legacy adapter reference-index prerequisite. Obtain a complete authenticated read-only checkout/archive or equivalent complete tracked-content index, verify commit and tree, enumerate all tracked source/text, resolve relative/absolute/dynamic imports, route strings, mocks, typeof, barrels and computed destinations. Record coverage, errors, paths/lines/blob SHAs and full physical impact; do not repeat bounded scans as exhaustive. If complete index remains unavailable, explicitly stop relocation and retain blockers rather than create redundant inventory. Only independently safe structural work within 18 paths; no alias activation, routing remediation or auth behavior change. S20D4 exact-reference prerequisite remains independent, OwnerSession still over ceiling. Functional remediation and runtime/build/backend/security/CI remain excluded.

## Commit policy

Two new Markdown paths only (summary + source appendix), 2/18 physical files, no existing file modification. Verify candidate tree before commit, exact parent, non-force leased branch update, full remote recursive tree comparison and committed documentation blob readback.
