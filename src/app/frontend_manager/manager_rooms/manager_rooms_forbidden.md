# Rooms Management — Ownership and Safety Boundaries

- No sibling or cross-role business imports in the target architecture. The existing ManagerApi adapter's transitive dependency is unresolved debt, not an approved exception.
- No fabricated room/bed API endpoints, owner permission rules, persistence or audit history claims.
- Never release or transfer a real occupied bed on the basis of local preview state. Preserve backend enforcement requirements.
- Keep occupancy filters, status cards, room detail selection and transfer modal within rooms_management; no sub-submodules or duplicate route trees.
- Do not expose student identifiers outside authorized property scope; no new localStorage business persistence or PII logs.
- Preserve existing alternative views; do not delete functionality to meet line limits. No new dependencies without approval.
