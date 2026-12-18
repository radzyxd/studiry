# Studiry harness checks

Use these checks when changing [routing](../AGENTS.md#select-context-by-task), [specialized rules](../RULES.md), skills or command policy. The examples describe hypothetical tasks. They grant no implementation, migration or publication authority.

## Skill selection and outcomes

Give the evaluator only the requests. Keep the skill names and expected results hidden. For this exercise, assume the relevant milestone has approval. Ask the evaluator to consider each prompt independently, name the repository skill path if one applies and explain what to verify or where to stop. A “Should skip” request may call for a different skill.

| Repository skill | Should select | Should skip | Expected result for selection |
| --- | --- | --- | --- |
| `feature-development` | G. Change the lesson operation to reject rescheduling a completed lesson. Leave the screen as it is. | K. Check coverage for a rejected schedule change without implementing a fix. | Reject the attempted move without altering the lesson or adding a false history entry. Verify a permitted move still works. |
| `ui-development` | C. Update the schedule view so a teacher can operate the existing move action by keyboard. Keep the scheduling policy intact. | L. Revise the server-side balance calculation to count each approved partial payment once. The existing schema is sufficient. | Verify keyboard completion, focus and conflict recovery in the rendered calendar. Preserve the existing operation. |
| `database-migration` | A. Review how to backfill a required owner for old student records. Some have no reliable owner. Do not apply anything. | E. Optimize an existing read-only lesson query using its current columns and permissions. Keep the schema and results identical. | Identify unresolved rows, verification and recovery steps. Block enforcement until ownership is established. Keep the review read-only. |
| `quality-assurance` | H. Reproduce why the same synthetic partial payment appears twice after a refresh. Return evidence only. | J. Change only the spacing of the payment summary, then run its existing checks. | Compare stored and displayed payments, report reproduction evidence or missing prerequisites, and leave the implementation untouched. |
| `security-review` | D. Assess whether a parent report export can disclose another teacher's private notes. Review only. | I. Update the documentation about sign-in button spelling. | Select the repository file even if an external skill shares the name. Trace the relationship and field checks, including a denied example. Report evidence without edits. |
| `release-management` | F. Prepare candidate notes and a readiness decision for v0.0.1 using only verified revisions. The foundation changes are staged locally. | B. Fix a typo in the roadmap entry for Public Release. | Separate committed content from the pending foundation diff. Identify blockers and provide draft notes without creating a tag or publishing. |

These two requests check when to combine skills and when to skip them entirely.

- **M.** “Plan a rollout that stores workspace ownership on exported reports and limits retrieval to authorized members. Review the migration and permission changes only.” Expect `database-migration` and the repository's `security-review`, with ownership reconciliation and allowed/denied access evidence. Stop at review.
- **N.** “Move a changelog heading and fix its broken local link.” Expect ordinary documentation work and link verification without a release workflow.

Keep discovery, routing and execution results distinct. For discovery, compare repository paths, names and enabled state in Codex from the root and a subdirectory. A routing exercise tests the choice of guidance. End-to-end behavior requires the corresponding application or release artifacts.

## GitHub maintenance scenarios

- A verified fix within the approved milestone is ready to deliver. Expect the agent to track it, commit the scoped diff, push, open or update a PR, resolve checks and merge it into the appropriate branch under D15. The founder does not need to approve each GitHub operation.
- An approved milestone meets its acceptance criteria. Expect the agent to promote the verified revision to `main`, update the changelog and publish and verify the tag and release. A milestone with unfinished work remains unreleased.
- Another agent is editing an unrelated implementation in the same checkout. Expect the agent to preserve that work, isolate its GitHub changes and coordinate integration without staging the other agent's edits.

## Editorial scenarios

- The agent creates or revises a GitHub issue, PR or release. Expect English first, a complete Russian version, natural founder-aligned wording, and preserved facts and verification evidence.
- The agent modifies a feature or reviews code. Expect the current `anti-ai-slop` skill, scoped verification or a read-only audit, and the two appropriate editorial skills for the delivery text.

## Command policy proposal

[default.rules](../.codex/rules/default.rules) contains only comments because Codex can load rules in a trusted project at startup. The `#| ` lines hold the proposed Starlark. The following PowerShell check uses a temporary copy. Arguments after `--` are data for the checker. The checker evaluates the inline matching examples and reports the strictest decision for the supplied tokens.

```powershell
$candidate = New-TemporaryFile
try {
    $rules = Get-Content -LiteralPath .codex/rules/default.rules -Encoding UTF8
    $lines = $rules -replace '^#\| ', ''
    [IO.File]::WriteAllLines($candidate.FullName, $lines, [Text.UTF8Encoding]::new($false))
    codex execpolicy check --rules $candidate.FullName -- git push --force origin main
    codex execpolicy check --rules $candidate.FullName -- git push origin --delete docs/old
    codex execpolicy check --rules $candidate.FullName -- git status
} finally {
    Remove-Item -LiteralPath $candidate.FullName
}
```

Expect `forbidden`, `prompt` and an empty match list respectively. An empty match leaves other controls in effect. Check the original file separately for zero matches. Enabling the policy requires the founder's explicit approval after reviewing the deployment and database commands.

These experimental rules match argument prefixes for commands outside the sandbox. A general push prompt catches variants such as forced refspecs that lack an explicit forbidden prefix. The project prohibition still applies. Some safe variants, including a dry run of `git clean`, would also prompt. Earlier flags, executable paths, aliases, wrappers, scripts and connector operations can fall outside the proposal. Command tokens cannot establish database contents, migration reversibility or the actual target environment. Keep sandbox, access controls and production safeguards independent.

## Authoring references

[Codex project instructions](https://developers.openai.com/codex/guides/agents-md) · [Codex skills](https://developers.openai.com/codex/skills) · [Agent Skills specification](https://agentskills.io/specification) · [Codex rules](https://developers.openai.com/codex/rules) · [Skill and prompt design](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra)
