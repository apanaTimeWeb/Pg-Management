# Owner I18n — Preservation boundaries

- Keep the existing OwnerI18n provider, useOwnerI18n hook and DictKey export at their existing path until complete consumer reference closure is verified.
- Do not change dictionary keys, English/Hindi strings, fallback order, default language, storage key, restore conditions, effect ordering, setter behavior, context value, error text or role layout composition.
- Do not add a facade, second provider, storage mechanism, locale pipeline, new language, route, business-domain ownership, or backend/CI integration in this structural batch.
- Do not claim full localization compliance or runtime verification from this dictionary extraction. OwnerAuth, OwnerSession, guards and other auth migration blockers are separate.
