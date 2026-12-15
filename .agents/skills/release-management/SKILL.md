---
name: release-management
description: Prepare Studiry release notes, check a version candidate or manage an explicitly authorized release. Skip ordinary commits and roadmap edits.
---

# Studiry release readiness

Use the [Git workflow](../../../docs/rules/git-workflow.md), [changelog](../../../CHANGELOG.md) and relevant [milestone](../../../ROADMAP.md). Identify the candidate revision and last verified release, if any. Distinguish staged or local work from what the candidate actually contains.

Compare the proposed version and notes with the revision range and available verification evidence. Flag missing checks, pending migrations and any unresolved recovery steps relevant to this candidate. A readiness request ends with a recommendation and draft notes. Apply the [founder's authorization boundaries](../../../AGENTS.md) to each external action.

**Completion evidence.** Account for included changes, exclusions, blockers and the exact revision reviewed. If publication was requested and authorized, verify the remote tag and release against that revision before reporting success. Check existing remote state before retrying an interrupted operation.
