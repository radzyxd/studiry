# Studiry testing rules

## Required

Choose evidence for the changed outcome. Use existing checks and synthetic fixtures appropriate to the authorized stage.

| Risk | Evidence to seek |
| --- | --- |
| Calculation or transition | Compare exact before/after values and a boundary or rejected case. |
| Persistence or access | Check stored effects as well as the response, including an independent teacher where ownership matters. |
| Interaction | Exercise the affected action at its normal entry point and verify its recovery path. |
| Documentation or harness | Resolve changed references, check routing and validate the relevant formats using the [harness checks](../AGENT-HARNESS.md). |

Distinguish observed failures, unavailable checks and untested assumptions. Report the smallest reproducible case for a regression.

## Proposed

Vitest and Playwright are candidates. Discover actual commands from the repository when tooling exists.
