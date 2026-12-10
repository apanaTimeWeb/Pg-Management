# Owner Maintenance Management — Route Composition Integration Guide

**Status:** STRUCTURAL_MIGRATION_COMPLETE (Owner domain source scope).

This is a framework route group, not a business module or independently portable business feature. It preserves the previously mixed screen without making either autonomous maintenance leaf depend on the other or on complaints_tickets.

## Integration contract
- Domain root redirect -> management page -> OwnerMaintenanceManagementComposition.
- Root layout provides navigation links and children only.
- Composition retains original local AMC-default tabs, property-change refresh, loading spinner and ordered leaf loads (AMC, schedule, complaint log).
- Header receives load callback; Statistics receives computed activeAmc, expiringAmc, overdueSchedule and totalComplaints; Tabs receives selected tab and setter. Original markup retained.
- Three business tables and data hooks are owned exclusively by their existing feature leaves. Host never reads browser storage, filters records, calculates business metrics or writes data.
- Independent AMC, preventive sample/schedule and complaint log pages remain available. Old sample route redirects to fixed view=sample, preserving unrelated queries. Role registry and legacy /owner/maintenance redirect target management.

## Structural verification
| Gate | Evidence |
|---|---|
| Canonical leaf ownership | PASS_SOURCE: two maintenance leaves; log belongs to complaints_tickets |
| Pure root shell | PASS_SOURCE: redirect and navigation; no business component folder at domain root |
| Preserved mixed screen | PASS_SOURCE: header/KPI/tab markup and refresh order compared; original leaf tables reused |
| Naming | PASS_SOURCE: exact root URL configurations and canonical leaf Main entries |
| Legacy closure | PASS_OWNER_SOURCE: 443 Owner TS/JS files read at pinned tree 98191179e1a941dd4ad175aea949846c20c06622; old Main and generic config removed, known consumers migrated |
| Dependency isolation | PASS_SOURCE for leaf business imports; explicit cross-leaf route composition host retained |
| Documentation | PASS_SOURCE: domain/leaf maps, forbidden/theme docs, integration and navigation notes reconciled |
| Runtime/backend/audit/CI | OUT_OF_SCOPE |

Other roles/repository-wide references not exhaustively scanned. No installed Next guide inspection via connector, runtime or production qualification. Existing property provider/browser records, styling and sample no-op interactions retained. The management route is the explicit route-only composition decision to preserve all previous mixed-screen behavior.
