# Superadmin authentication — Forbidden boundaries

- Do not place business code in the domain root, create parallel route trees or import sibling business modules.
- Do not delete existing screens, controls, source or unresolved workflows to achieve a passing audit.
- Do not guess endpoint URLs, permissions or state changes. Mock/localStorage auth only. Server authentication and forced password-change endpoint not implemented.
- Host authentication and navigation may be consumed only through documented infrastructure contracts.
