---
name: feature-development
description: Implement or change a Studiry domain workflow, such as lesson rescheduling or payment allocation. Skip presentation-only edits.
---

# Studiry domain workflow

Identify the actor, starting records and observable outcome in the [product requirements](../../../docs/PRD.md). Use the [business rules](../../../docs/rules/business-logic.md) for the affected decisions. Flag an unresolved policy only when it changes the requested result.

Trace the existing entry point to the operation that changes the records. Check which views depend on those records. For example, moving a lesson may change both the calendar and the list of upcoming lessons. Limit follow-up edits to code that depends on the new behavior.

**Completion evidence.** Exercise the normal entry point with a permitted change and a rejected case. Compare resulting records and affected views, including history where applicable. Verify that a core workflow still works with AI unavailable.
