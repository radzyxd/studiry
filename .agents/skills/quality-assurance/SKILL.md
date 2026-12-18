---
name: quality-assurance
description: Reproduce a Studiry regression, assess test coverage or run a targeted acceptance review. Routine checks during implementation can stay with the owning skill.
---

# Studiry quality assessment

Turn the reported symptom or acceptance criterion into an observable comparison. Use the [testing rules](../../../docs/rules/testing.md) to choose the smallest check that distinguishes the expected result from the suspected failure.

When screens disagree, compare both views against the same records and time window. If a payment appears twice, check whether the system saved two payments or displayed one payment twice. If the user asks only for a review, report the finding without changing files.

**Completion evidence.** Return the minimal starting state, action, expected and observed outcome, and reproducibility. For a requested fix, rerun the failing path and an adjacent unaffected case. For a coverage review, map each material gap to a concrete missing assertion.
