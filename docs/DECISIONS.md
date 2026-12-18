# Studiry decision log

English · [Русский](DECISIONS.ru.md)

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
| D08 | Accepted | [Give each teacher one personal workspace](#d08-personal-workspace-access) with a single owner. | The founder approved the proposed model and its implementation on 2026-12-15. Direct ownership covers the first journey and makes isolation testable with two teachers. |
| D09 | Accepted | Use one repository harness with task-specific rules and skills across Codex models. | Keep project constraints discoverable while loading specialized guidance on demand. Founder brief, 2026-12-15. |
| D10 | Accepted | Astra checks `ecc-guide` and `anti-ai-slop` for applicability from the first request of every chat and on every subsequent request or task. | [Skill selection](../AGENTS.md#select-context-by-task) defines the triggers and fallback across environments. Founder instruction, 2026-12-15. |
| D11 | Proposed | Review the [command policy](../.codex/rules/default.rules) before enabling any entries. | Validate actual command prefixes against the chosen toolchain. Policy activation requires a separate founder decision. |
| D12 | Accepted | All agents must [review each description before delivery](../AGENTS.md#review-descriptions-before-delivery) across GitHub and other channels. Use `humanizer` for English and `humanizer-ru` for Russian. | Each version should sound natural and match the actual work while preserving attribution and required disclosures. Founder instruction, 2026-12-15. |
| D13 | Accepted | The founder approved committing and pushing v0.0.1 and merging it into a new documentation branch. Changes to `main`, tags, GitHub Releases and work on v0.1.0 are outside this approval. | The agents chose `docs/v0.0.1` as the target, `origin/main` at `03dd5ca` as its base and `--no-ff` to preserve the merge from `docs/project-foundation` in history. 2026-12-15. |
| D14 | Accepted | Start v0.1.0 Application Foundation with the teacher sign-in journey. The teacher signs in and lands in their own workspace. | On 2026-12-15 the founder approved the transition, then approved D08 and asked for a working implementation with verification using two synthetic teachers. |
| D15 | Accepted | [Delegate ongoing GitHub maintenance](#d15-github-maintenance) to every Studiry agent, including commits, pushes, issues, PRs, merges into `main` and publication of GitHub Releases. | The founder granted full GitHub autonomy on 2026-12-18. Product milestone gates and the authorization boundaries in AGENTS.md still apply. |
| D16 | Accepted | [Use the founder's voice and bilingual project communication](#d16-bilingual-project-communication), English first and Russian second, with mandatory editorial and code quality skills. | Founder instruction, 2026-12-18. Applies to every Studiry agent and all project-facing communication. |
| D17 | Accepted | [Windows desktop](#d17-windows-desktop) with local accounts, teams and a cash journal. | Founder request and role clarifications, 2026-12-18. |

## D17 Windows desktop

The founder requested a portable app and delegated the technical choices. The [desktop package](../desktop) uses Electron, React, strict TypeScript and SQLite. D08 continues to govern the separate web workspace.

Independent tutors and business owners create a team and become its administrator. Owners can teach in their own team. Invited tutors join by code. Everyone sees names and roles. Only the author and their team administrator can see subjects, goals, notes and journal entries. Only the author can edit these records. The administrator alone sees the invitation code after registration and can rename the team.

The [main process](../desktop/main.ts) holds the signed-in identity in memory. The [service](../desktop/service.ts) validates commands, assigns roles and filters data before it reaches the interface. Passwords use salted scrypt. The [database](../desktop/database.ts) stores amounts in integer kopecks. Schema initialization and registration use transactions. A newer database version stops startup without a reset. Close the app before copying the database for backup.

## D08 Personal workspace access

**Accepted for v0.1.0 on 2026-12-15.** Each teacher works alone with one account and one personal workspace. Every workspace has exactly one owner. The [data model](DATABASE.md) records this relationship directly. A separate membership record would repeat it.

On the first successful sign-in, the server finds or creates the account's personal workspace before opening it. Retries and concurrent sign-ins must resolve to the same workspace. If setup fails, show a retry option and keep workspace data inaccessible. Later sign-ins reuse the workspace and its saved name.

A valid session identifies one account. Several sessions can refer to the same account. On every protected request, the server resolves the account from the session, checks the requested operation and limits the query to workspaces owned by that account. Client-supplied IDs can identify a target but cannot grant access. Future student, lesson and payment records belong to a workspace. The server must check the workspace each record actually belongs to.

| Action | Owner of workspace A | Teacher who owns B | Guest or invalid session |
| --- | --- | --- | --- |
| Sign in and open the app | Open A | Open B | Show sign-in until authentication succeeds |
| List accessible workspaces | A only | B only | Require sign-in |
| Read A directly | Return A | Generic `404` | Require sign-in |
| Rename A | Save the validated display name | Generic `404` | Require sign-in |

The same rules apply with A and B reversed. For a rename, constrain the write itself by both workspace and owner, and accept only the new display name. Deny other operations by default. A direct request for another teacher's workspace should return the same generic `404` as an unknown ID. Without a valid session, protected data requests return `401` and protected pages lead to sign-in. Denials reveal no workspace details and leave both workspaces untouched.

Revisit separate memberships when a workspace needs multiple participants. Defer invitations, shared workspaces, switching, ownership transfers, organization roles and student or parent access until their permissions are defined.

## D15 GitHub maintenance

**Accepted on 2026-12-18.** The founder delegates GitHub management to every agent working on Studiry. This includes routine settings and tracking, branches, commits, pushes, pull requests, merging verified work into `develop` and `main`, version tags and GitHub Releases. Agents carry out these operations autonomously for approved work, keeping the founder informed through verified results. This updates the integration and release approvals in D04 and D13. The [Git workflow](rules/git-workflow.md) describes the checks and delivery sequence.

## D16 Bilingual project communication

**Accepted on 2026-12-18.** Public project communications speak on the founder's behalf. English is the primary language, with a matching Russian version for human-facing documentation and GitHub content. Every agent applies `humanizer` to English prose, `humanizer-ru` to Russian prose and `anti-ai-slop` to code tasks and reviews. Keep factual authorship and verification evidence accurate. The [language and founder voice rules](../AGENTS.md#language-and-founder-voice) define the format.

## GitHub configuration

Agents maintain routine repository settings under D15. The configuration below describes the intended setup. Existing protection and access controls must be respected.

| Setting | Intended configuration |
| --- | --- |
| Description | I’m building a workspace for tutors to manage students, lessons, payments and learning plans. / Разрабатываю рабочее пространство для репетиторов: ученики, занятия, оплата и планы обучения. |
| Topics | `edtech`, `tutoring`, `education`, `saas`, `crm`, `typescript`, `nextjs`, `postgresql` |
| Branch protection | Keep `main` as default. Protect `main` and, once created, `develop` against force pushes and deletion. Require pull requests for integration. Enable required CI checks after the corresponding jobs exist. Require an independent approval when a second reviewer is available. |
| Issues | Use one issue per deliverable with scope, acceptance criteria and milestone. Use labels for bugs, enhancements, documentation and decisions awaiting the founder. |
| Pull requests | For routine work, open focused PRs into `develop` with the issue, changes and checks. Promote verified work from `develop` to `main` when it is ready. Publish a GitHub Release when an approved milestone meets the release criteria. |
