# Studiry progress

English · [Русский](PROGRESS.ru.md)

## 2026-12-18 · Windows desktop

For [issue #10](https://github.com/radzyxd/studiry/issues/10), the Windows x64 build passed type checking and all five [desktop tests](../desktop/tests) with synthetic data. Coverage included both registration paths, invalid codes, duplicate email, per-subject defaults, a failed registration transaction, team isolation, permissions, exact totals and sign-in after restart. Light and dark layouts were checked at desktop and narrow widths with keyboard and pointer input.

The [packaged app check](../desktop/smoke.ps1) launched the unsigned executable twice on Windows 10, registered a business owner, opened team finances, signed out and recovered the team after signing back in. The build remains local. CI and the web workspace are tracked separately.

## 2026-12-18 · Bilingual project communication

[D16](DECISIONS.md#d16-bilingual-project-communication) establishes the founder's voice for GitHub communications and requires English and Russian versions, with the appropriate editorial skills and mandatory code quality review. The README, roadmap, changelog, product requirements, architecture, data design, design brief, security requirements, decision log and progress now have paired Russian versions. The repository description, existing Issues and PRs were updated in both languages; eight repository topics and eleven roadmap milestones were configured. [Issue #5](https://github.com/radzyxd/studiry/issues/5) tracks the work. The documentation and GitHub maintenance changes are isolated from the active implementation. Both `main` and `develop` now require PRs and resolved review conversations, enforce protection for administrators, and block force pushes and deletion. No mandatory approving reviewer is configured while the project has no second reviewer. CI checks will become required once the relevant jobs exist. [Issue #6](https://github.com/radzyxd/studiry/issues/6) tracks CI, and [issue #7](https://github.com/radzyxd/studiry/issues/7) tracks the outstanding licensing decision. Verified 10 language pairs, 217 local links in the active checkout and 177 in the documentation branch; roadmap versions, decision IDs and README command blocks matched. Git whitespace checks passed.

## 2026-12-18 · GitHub maintenance

The founder delegated ongoing GitHub operations to all Studiry agents under [D15](DECISIONS.md#d15-github-maintenance). The root instructions, Git workflow, milestone and release guidance now cover autonomous issue tracking, commits, PRs, integration into `develop` and `main`, and publishing verified releases. Existing milestone scope gates remain in effect. The repository is public, so agents must check what they publish.

The GitHub workflow update is isolated from the local teacher-workspace implementation. The latter remains on its own working branch pending integration. All 58 local document links in the active checkout and 48 in the documentation branch resolved. Git whitespace checks passed. The agent merged [PR #2](https://github.com/radzyxd/studiry/pull/2) into `develop` and [PR #3](https://github.com/radzyxd/studiry/pull/3) into `main`. [Issue #1](https://github.com/radzyxd/studiry/issues/1) is closed. [Issue #4](https://github.com/radzyxd/studiry/issues/4) tracks integration of the first teacher journey.

## 2026-12-15 · v0.0.1 Project Foundation and agent harness

The foundation covers the product brief, roadmap, architecture, data ownership, interface requirements and security controls. The agent harness adds [task-based routing](../AGENTS.md#select-context-by-task), [eight sets of rules](../RULES.md), six repository skills and [evaluation scenarios](AGENT-HARNESS.md). The proposed command policy is inactive.

The founder approved a commit, a push and a merge into a new documentation branch. The agents chose to branch `docs/v0.0.1` from `origin/main` at `03dd5ca` and merge `docs/project-foundation` with `--no-ff`. [Decision D13](DECISIONS.md) records the scope of approval. The milestone remains unreleased.

### Verified

- Reviewed all 27 Markdown files, including the six skill files in the hidden skills directory. All project prose was in English. The repository contained no Russian or bilingual passages to edit.
- [Decision D12](DECISIONS.md) extends [editorial review](../AGENTS.md#review-descriptions-before-delivery) to every agent. Codex found `humanizer` and `humanizer-ru` from the root and `docs/rules`. The review covered nine GitHub and non-GitHub contexts, including English, Russian and bilingual descriptions.
- Read the current local `ecc-guide` and `anti-ai-slop` instructions and checked both names through Codex discovery. [Decision D10](DECISIONS.md) records Astra's standing applicability check, including the first message of new chats.
- The skill creator's validator accepted all six skills. Codex CLI 0.178.0-alpha.5 reported all six enabled at repository scope from both the root and `docs/rules`. A user-level ECC skill also uses `security-review`. The routing table selects the repository path for Studiry work.
- In an independent review, the evaluator chose the expected skills and respected the limits on action for all 14 prompts, including a combined migration and access review. Automatic invocation across models and application behavior remain untested.
- In a temporary copy, `codex execpolicy check` accepted 20 proposed prefixes with 36 positive and 22 negative inline examples. A 59-command matrix produced 7 forbidden decisions, 39 prompts and 13 unmatched cases. The original comments-only file matched none of five probes. The documented PowerShell example also passed.

### Pending

The licensing model and GitHub settings await review. Revisit the proposed command prefixes once the database and deployment tools are chosen. Policy activation and the start of v0.1.0 each require founder approval.

## 2026-12-10 · v0.0.1 Project Foundation

The initial documentation was ready for founder review on December 10.

### Repository inspection

- The supplied working directory initially contained only Git metadata. The index was empty, HEAD was unborn on `master`, and no remotes were configured.
- The GitHub connector confirmed access to `radzyxd/studiry`. The GitHub CLI was unavailable on PATH. Read-only inspection found a single remote branch, `main`, at `03dd5ca` (`Initial commit`).
- That commit contained a short README and a Node-oriented `.gitignore`, with no license file. The local checkout now uses that existing history through `origin` and the local `docs/project-foundation` branch.

### Completed

- Expanded the README and recorded the product scope, full milestone sequence and engineering workflow.
- Documented architecture, data ownership, design and security requirements, including open decisions. Added an unreleased changelog entry and a decision log with proposed GitHub settings.
- Preserved existing ignore rules, including the safe environment-example exception, and added exclusions for local deployment metadata and Playwright output.

### Verification

Reviewed all 11 Markdown documents for naming and consistency, resolved 25 relative links, and checked all 11 roadmap milestones in order. Git ignore behavior matched expectations for 14 representative paths, including local secrets and the trackable environment example. The staged diff passed Git's whitespace check. Application tests are inapplicable at this documentation-only milestone.

### Follow-up from the initial review

1. The proposed commit was `chore: establish initial project foundation`. The founder subsequently approved the commit and the documentation branch workflow in D13.
2. Before implementation, agree on the first teacher journey, workspace ownership, roles and isolation scenarios. Review navigation and accessibility requirements for that journey.
3. If the founder authorizes v0.1.0, verify stack compatibility, settle module and data boundaries, and agree on acceptance criteria for sign-in, tenant isolation, layout and CI.

See [DECISIONS.md](DECISIONS.md) for the latest decisions. Application setup, the dependency manifest, database schema and application tests belong to later work.
