# Owner Properties — Domain Map

Status: PARTIAL — canonical component relocation.

- properties_directory: original property overview and service directory, create wizard and dynamic detail.
- properties_buildings: building and floor creation views.
- properties_floors: floor records and building filters.
- properties_information: PG details and editing.

Legacy component adapters, dynamic route redirects, root loading/error and url_config remain pending consumer closure and root quarantine. Actual property/building/floor aggregate contracts are not verified. No API behavior invented.

## RBG-S22B — Bounded property service separation
Properties Directory now owns internal planned-bed calculation, optional room/bed initialization and helper input types. Original public create/read/type/service paths remain, including existing storage and plan dependencies. Original property/audit operations and read behavior are unchanged. Public consumer closure, root quarantine and actual aggregate/API contracts remain pending; source-only verification.

## RBG-S22N — Remaining property-specific internal separation
At baseline `78a387d52845ae24ffc06e8fb4b7a17f68bcec20`, existing S22B planned-bed calculation and room/bed generation remain unchanged. Properties Directory now additionally owns the original property record construction/defaults and owner-scoped list filter. Public OwnerProperties/OwnerCreate/OwnerRead/OwnerTypes paths remain, with subscription checks, storage reads/writes, room generation and audit orchestration unchanged. Information, Buildings and Floors retain independent existing sample/editing behavior; no aggregate contract inferred. Source-only.

## RBG-S22R — Owner seasonal pricing service internals
At baseline `842896ae6b126ea4324fbad20a1d94e6a977ab37`, Properties Directory owns the existing seasonal pricing rule predicate and transient record construction, based on the verified dynamic detail consumer. Public OwnerPricing service retains its storage read, existing three operations and no-op deletion. There is no separate Owner pricing leaf in the inspected tree. Superadmin Portfolio pricing adapter is independent and unchanged. No persistence, calculation, new contract or UI wiring. Source-only.
