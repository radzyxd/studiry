# Studiry Git workflow

## Required

- Inspect the current branch, remotes, index and working tree before changing Git state. Keep unrelated staged work out of the requested commit. [Project authorization](../../AGENTS.md) applies to all Git clients and connectors.
- Use `main` as the stable default and `develop` for integration. Choose `feature/*`, `fix/*`, `refactor/*` or `docs/*` for focused work.
- Use Conventional Commits with a lowercase subject. Allowed types are `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, `ci` and `style`.
- Use Semantic Versioning. Keep unreleased changes distinct from published versions in [CHANGELOG.md](../../CHANGELOG.md).
- Report verified remote results. If a GitHub operation is unavailable, identify the outstanding manual action.

## Proposed

See the [GitHub configuration proposal](../DECISIONS.md) for branch protection and routine PRs. Decision D13 in the same log covers the v0.0.1 documentation merge.
