# Integrations — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Payment gateways; SMS and WhatsApp; biometric devices; webhooks. Existing placeholder UI; provider credentials and gateway contract must not be invented.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_integrations` (query-preserving redirect).
- Capability: `superadmin_integrations/integrations_providers`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing placeholder UI; provider credentials and gateway contract must not be invented.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
