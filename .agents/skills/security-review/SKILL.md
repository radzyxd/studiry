---
name: security-review
description: Review Studiry trust boundaries or verify changes to sign-in, permissions, tenant isolation, sensitive data disclosure or Copilot tools.
---

# Studiry access and privacy review

Identify the actor, intended permission, target and returned or modified data. Apply the relevant [security rules](../../../docs/rules/security.md) and [boundary controls](../../../docs/SECURITY.md). Trace the decision through the server operation to the final read, write or external disclosure.

Use synthetic examples to compare an authorized action with the same request under a different teacher or restricted role. For Copilot, inspect the context sent, tool parameters and whether confirmation still covers the target at execution.

**Completion evidence.** For each boundary, identify the enforcement point and evidence of allowed and denied outcomes, including absence of unintended side effects. Tie any finding to a location, impact and verification step. Distinguish design gaps from observed implementation defects.
