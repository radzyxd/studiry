---
name: release-management
description: Prepare Studiry release notes, check a version candidate or manage an approved milestone release. Skip ordinary commits and roadmap edits.
---

# Studiry release readiness

Use the [Git workflow](../../../docs/rules/git-workflow.md), [changelog](../../../CHANGELOG.md) and relevant [milestone](../../../ROADMAP.md). Identify the candidate revision and last verified release, if any. Distinguish staged or local work from what the candidate actually contains.

Prepare release notes in English first and Russian second, following the [founder voice rules](../../../AGENTS.md#language-and-founder-voice). Compare the proposed version and notes with the revision range and available verification evidence. Flag missing checks, pending migrations and any unresolved recovery steps relevant to this candidate. A readiness-only request ends with a recommendation and draft notes. Under [D15](../../../docs/DECISIONS.md#d15-github-maintenance), agents publish ready releases for approved milestones without another approval. Follow the [founder's authorization boundaries](../../../AGENTS.md) and stop publication when material release blockers remain.

**Completion evidence.** Account for included changes, exclusions, blockers and the exact revision reviewed. When publishing, verify the remote tag and release against that revision before reporting success. Check existing remote state before retrying an interrupted operation.
