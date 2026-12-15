# Studiry agent instructions

**Current scope · v0.0.1** permits repository preparation, documentation and the agent harness only. Defer application scaffolding, dependency installation, database creation, authentication, UI and external integrations. The foundation commit and any change to Codex permissions or policy activation require founder approval.

## Authority

- Inspect relevant files and Git state. Define observable success criteria and a short plan proportional to the task. Preserve user edits and existing behavior. Choose routine implementation details independently within scope.
- Obtain explicit founder approval before advancing a [milestone](ROADMAP.md), making significant product, design or architectural decisions, changing the agreed stack, adding infrastructure, performing irreversible operations, rewriting history, deleting existing files or branches, merging, pushing, publishing or deploying. Explain the impact. Never force-push.
- Record significant decisions in [DECISIONS.md](docs/DECISIONS.md). Draft, Proposed and TBD items confer no approval. Selecting a skill grants no additional authority.
- Keep secrets and real student data out of the repository. Enforce teacher isolation and authorization on the server. Keep core teaching workflows usable without AI.
- Communicate with the founder in Russian. Write code, identifiers, technical docs, README and commits in English.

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

For changes, run safe local checks, fix regressions you cause and rerun affected checks autonomously. Review the diff and update affected docs and [progress](docs/PROGRESS.md). Report the result, files, checks actually run, failures or gaps, open issues and next step. Stop at the approved milestone.
