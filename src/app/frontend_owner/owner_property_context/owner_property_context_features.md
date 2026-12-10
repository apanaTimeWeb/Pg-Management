# Owner Property Context — Shared role infrastructure

## RBG-S21B — Internal structural separation (source-only)

Baseline: b19e090fb0a85bebf5c58c49d04511b2d7ffb48d. This is existing shared role provider infrastructure, not a new business domain or sidebar item. The public implementation stays at `../owner_components/OwnerPropertyContext.tsx`; existing imports and context identity remain unchanged. No facade, alias or duplicate provider.

| File | Responsibility |
|---|---|
| `../owner_components/OwnerPropertyContext.tsx` | Context identity/default value, public useOwnerPropertyContext, provider composition |
| `owner_property_context_hooks/useOwnerPropertyContextState.ts` | Existing state/effects, session lookup, demo seed, property listing/refresh and selection persistence |
| `owner_property_context_types/OwnerPropertyContextTypes.ts` | Existing context value type and Property type dependency |

Data flow: the provider calls the internal state hook once per render, exposes the existing five value fields, and consumers use the unchanged public hook. Default context remains selectedPropertyId='all', empty properties, loading=true and no-op setters/refresh. State starts with null user, 'all' selection, empty list and loading=true. The first effect reads the session when window exists; the second effect runs on user?.id, seeds demo data before reading session, lists properties only for role owner, restores the existing sessionStorage spg_owner_ui_state value when truthy and sets loading false. Refresh uses the captured user only when role is owner. Selection updates state then writes the same sessionStorage key. No added validation, clearing, memoization, storage or error handling. Existing render-time callback identity and effect dependency lists are preserved.

External dependencies remain existing OwnerProperties.propertiesApi/Property, OwnerSession.getSession and owner_mock_seed.seedIfNeeded; no relocation or backend integration. Role layout order remains guard → I18n provider → property provider → navigation host. S20D4 shared auth relocation and full public provider relocation remain pending; exhaustive consumer closure is not claimed. No runtime/build/backend/security/CI verification.
