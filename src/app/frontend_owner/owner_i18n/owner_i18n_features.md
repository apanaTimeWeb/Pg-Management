# Owner I18n — Role infrastructure map

## RBG-S21A — Legacy provider dictionary separation (source-only)

Baseline: fb33cb79cb22a9dc53ace295b56b9854036e3b77. This is shared role translation infrastructure, not a new business domain, route or sidebar item. The existing OwnerI18n.tsx remains the actual provider and consumer-hook implementation at its existing public path; no alias, facade or provider relocation.

| Source | Ownership |
|---|---|
| `../OwnerI18n.tsx` | Existing context, provider, public DictKey type and useOwnerI18n hook |
| `owner_i18n_constants/OwnerI18nDictionaries.ts` | Existing English and Hindi dictionary objects, extracted without changing keys, values or object shape |

The provider starts in English, restores only en/hi from the existing spg_ui_owner_lang localStorage key on mount, and writes that same key on setLang. Translation lookup remains current language, then English, then key. The same error is thrown outside the provider. Role layout keeps guard, I18n provider, property provider and navigation host in their existing order. No route, storage behavior, UI, hook signature or auth change.

This batch extracts existing private dictionary data only. It is not a migration to the feature-local locale/next-intl pipeline; no new business feature or language is introduced. Existing public import paths stay intact. Full provider relocation would require complete consumer reference verification; not claimed. RBG-S20D4 OwnerAuth and other shared-auth closure remain pending and are independent of this batch.

Source verification only: no runtime, build, backend, security or CI qualification.
