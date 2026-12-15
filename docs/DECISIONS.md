# Studiry decision log

**Accepted** means the founder approved the decision. **Proposed** marks an option awaiting review. **TBD** marks an open question. When the founder decides, record the date, reason and new status.

| ID | Status | Decision or question | Rationale or next review |
| --- | --- | --- | --- |
| D01 | Accepted | Use a domain-oriented modular monolith and strict TypeScript. | Keep deployment and operations simple while separating business responsibilities. Founder brief, 2026-12-10. |
| D02 | Accepted | Isolate teachers' data and enforce ownership and permissions on the server from the first application milestone. | Teachers may handle sensitive information about minors. Founder brief, 2026-12-10. |
| D03 | Accepted | Keep core workflows usable without AI. Constrain Copilot to authorized structured context and defined tools, with confirmation for significant changes. | The application owns business rules and access decisions. Founder brief, 2026-12-10. |
| D04 | Accepted | Use milestone gates, the specified Git branch roles, Conventional Commits and Semantic Versioning. | Preserve founder control over scope, integration and releases. Founder brief, 2026-12-10. |
| D05 | Proposed | Adopt the candidate stack listed in the [README](../README.md) at the milestones where it is needed. | Review runtime, libraries and compatibility during v0.1.0. Versions and package manager are TBD. |
| D06 | Proposed | Use the initial four-color palette in the [design brief](DESIGN.md). | Review both themes, interaction states and accessibility before adopting tokens. |
| D07 | TBD | Select the licensing model. | Founder decision pending. Defer adding a license. |
| D08 | TBD | Define workspace ownership, organization membership and scope of each role. | Review isolation scenarios before approving a logical schema. |
| D09 | Accepted | Use one repository harness with task-specific rules and skills across Codex models. | Keep project constraints discoverable while loading specialized guidance on demand. Founder brief, 2026-12-15. |
| D10 | Accepted | Astra checks `ecc-guide` and `anti-ai-slop` for applicability from the first request of every chat and on every subsequent request or task. | [Skill selection](../AGENTS.md#select-context-by-task) defines the triggers and fallback across environments. Founder instruction, 2026-12-15. |
| D11 | Proposed | Review the [command policy](../.codex/rules/default.rules) before enabling any entries. | Validate actual command prefixes against the chosen toolchain. Policy activation requires a separate founder decision. |
| D12 | Accepted | All agents must [review each description before delivery](../AGENTS.md#review-descriptions-before-delivery) across GitHub and other channels. Use `humanizer` for English and `humanizer-ru` for Russian. | Each version should sound natural and match the actual work while preserving attribution and required disclosures. Founder instruction, 2026-12-15. |
| D13 | Accepted | The founder approved committing and pushing v0.0.1 and merging it into a new documentation branch. Changes to `main`, tags, GitHub Releases and work on v0.1.0 are outside this approval. | The agents chose `docs/v0.0.1` as the target, `origin/main` at `03dd5ca` as its base and `--no-ff` to preserve the merge from `docs/project-foundation` in history. 2026-12-15. |

## Proposed GitHub configuration

These are recommendations for the founder. Applying remote settings requires separate approval.

| Setting | Proposal |
| --- | --- |
| Description | Studiry is a planned workspace for tutors to manage students, lessons, payments and personalized learning. |
| Topics | `edtech`, `tutoring`, `education`, `saas`, `crm`, `typescript`, `nextjs`, `postgresql` |
| Branch protection | Keep `main` as default. Protect `main` and, once created, `develop` against force pushes and deletion. Require pull requests for integration. Enable required CI checks after the corresponding jobs exist. Require an independent approval when a second reviewer is available. |
| Issues | Use one issue per deliverable with scope, acceptance criteria and milestone. Use labels for bugs, enhancements, documentation and decisions awaiting the founder. |
| Pull requests | For routine work, open focused PRs into `develop` with the issue, changes and checks. Promote a reviewed milestone from `develop` to `main` with explicit merge approval. D13 covers the initial documentation branches. |
