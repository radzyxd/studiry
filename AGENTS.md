# Studiry agent instructions

**Current scope · v0.1.0** covers the [first teacher journey](docs/DECISIONS.md#d08-personal-workspace-access). A teacher signs in, opens a personal workspace and can rename it. Use a local test database and synthetic teachers for verification. The founder approved this scenario and its implementation. The rest of D05, additional roles, external services and changes to Codex permissions or policy activation still require approval.

## Authority

- Inspect relevant files and Git state. Define observable success criteria and a short plan proportional to the task. Preserve user edits and existing behavior. Choose routine implementation details independently within scope.
- The founder delegates ongoing management of `radzyxd/studiry` to every agent. Follow the [Git workflow](docs/rules/git-workflow.md) without requesting approval for routine repository operations, including commits, pushes, issue and project maintenance, merges into `develop` and `main`, tags and GitHub Releases. This standing authorization applies at every approved milestone.
- Obtain explicit founder approval before advancing a [milestone](ROADMAP.md), making significant product, design or architectural decisions, changing the agreed stack, adding infrastructure, deploying, changing repository visibility or access permissions, or performing destructive operations such as rewriting history or deleting existing files, branches, repositories or release history. Explain the impact. Never force-push or bypass branch protection.
- Record significant decisions in [DECISIONS.md](docs/DECISIONS.md). Draft, Proposed and TBD items confer no approval. Selecting a skill grants no additional authority.
- Keep secrets and real student data out of the repository. Enforce teacher isolation and authorization on the server. Keep core teaching workflows usable without AI.
- Communicate with the founder in Russian. Write code, identifiers, technical docs, README and commits in English.

## GitHub ownership

Every agent owns the GitHub follow-through for work it performs. For project changes, check the repository and relevant Issues, Pull Requests and CI at the start. Reuse an existing issue or create one for a deliverable that needs tracking. Keep the issue, branch, PR and milestone status accurate as the work progresses.

After verification, commit the scoped changes, push the branch, open or update its PR, resolve review findings and failed checks, and merge when the destination branch is ready. Integrate completed tasks into `develop` and promote release-ready changes to `main`. Publish and verify the corresponding GitHub Release when an approved milestone is complete. If another agent owns pending changes, coordinate through the existing branch and issue; keep unowned work out of the commit. Honor read-only requests. Report actual GitHub links, check results and any blocker to delivery.

## Select context by task

For every applicable local skill, open its current `SKILL.md` and follow it within Studiry's rules. If a relevant skill is unavailable, say so and continue under the project rules.

At the start of every request or new task, including the first message of every new Studiry chat, Astra must check whether each of the following skills applies without waiting for a reminder.

- `ecc-guide` applies to ECC, including selection of its skills, commands, agents, hooks and rules, installation and configuration. Verify conclusions against the current files available.
- `anti-ai-slop` applies to code tasks. Implement the smallest sufficient change and verify it through the normal entry point. Keep reviews read-only. For fixes and refactors, preserve existing contracts within scope and verify affected behavior.

For specialized changes, open [RULES.md](RULES.md) explicitly and follow only the relevant rows. Codex does not load this index automatically. Use [progress](docs/PROGRESS.md) for the current baseline and the roadmap for scope questions. Add a nested `AGENTS.md` only when a module needs local guidance.

| Requested outcome | Repository skill |
| --- | --- |
| Change a domain workflow | [feature-development](.agents/skills/feature-development/SKILL.md) |
| Build or change a screen or interaction | [ui-development](.agents/skills/ui-development/SKILL.md) |
| Change a schema, migrate data or review migration rollout | [database-migration](.agents/skills/database-migration/SKILL.md) |
| Investigate regressions or assess test coverage | [quality-assurance](.agents/skills/quality-assurance/SKILL.md) |
| Change authentication, access rights or data disclosure, or review their safety | [security-review](.agents/skills/security-review/SKILL.md) |
| Prepare or assess a versioned release | [release-management](.agents/skills/release-management/SKILL.md) |

Use the linked repository paths for Studiry workflows when names collide, especially `security-review` in ECC. Combine repository skills only when the task crosses those boundaries. Ordinary documentation edits and routine checks need no repository skill.

## Review descriptions before delivery

Every agent, including Astra, must review each description before sharing it, starting with the first applicable request in every Studiry chat. This covers GitHub repository descriptions, issues, pull requests and releases, as well as documentation, UI copy, product descriptions, announcements and work messages in any channel.

Follow the project's language conventions for the format. Apply `humanizer` to each English version and `humanizer-ru` to each Russian version. For bilingual descriptions, review both versions separately with their respective skills.

Check the description against the actual result. Write in Studiry's voice, use concrete details and cut stock phrases and unnecessary commentary about how the text was generated. Preserve facts, exact quotations, links, conditions, technical accuracy, authorship and required disclosures. Never add claims that the work was done by hand. If the text already reads naturally and accurately, leave it as written.

## Finish

For changes, run safe local checks, fix regressions you cause and rerun affected checks autonomously. Review the diff and update affected docs and [progress](docs/PROGRESS.md). Complete the applicable [GitHub workflow](#github-ownership) before reporting the result. Include the files, checks actually run, failures or gaps, issue and PR links, release status and next step. Stop at the approved milestone.
