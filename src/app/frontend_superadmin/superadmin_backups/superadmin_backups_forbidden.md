# Backup and recovery — Forbidden boundaries

- Do not place business code in the domain root, create parallel route trees or import sibling business modules.
- Do not delete existing screens, controls, source or unresolved workflows to achieve a passing audit.
- Do not guess endpoint URLs, permissions or state changes. Existing backup screen includes destructive restore controls; verified backup/restore API absent.
- Host authentication and navigation may be consumed only through documented infrastructure contracts.
