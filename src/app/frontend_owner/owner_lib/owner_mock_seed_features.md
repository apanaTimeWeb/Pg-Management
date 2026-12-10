# Owner shared browser demo seed — RBG-S21C

Baseline: 79e77f8f9ae97ecaea1f19b2b14a2aa94ba9c4c0. Existing host seed remains at owner_mock_seed.ts, with original seedIfNeeded, PROP_1_ID and PROP_2_ID exports, session dependency, guard conditions, stable identifiers, timestamps, collection-write order and completion marker. No new route or business domain.

Five private record arrays (collections 15–19) now live in the actual owning submodules' mock/fixture layers. Each factory is called once at the original array creation position, with the same local IDs/date inputs; the original localStorage writes stay in the host. No new module initialization side effects, dependency cycle, runtime API, alias, facade or duplicate records. Existing collections 1–14 remain unchanged. The fixtures are browser demo seed data, not a new MSW or API contract, and do not replace separately retained sample views.

Other role-level shared source files, root route configuration, framework boundary files, providers, navigation, authentication and S20/S21 changes are intentionally left intact. Legacy service/public-path relocation requires exhaustive reference closure, still pending. Source-only verification; runtime, backend, security and CI excluded.
