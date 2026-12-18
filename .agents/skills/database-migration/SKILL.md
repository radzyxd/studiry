---
name: database-migration
description: Design, change or review Studiry schemas, data migrations and rollout plans. Skip ordinary queries against an unchanged schema.
---

# Studiry data transitions

Compare the proposed change with the current schema, applied migrations and [data invariants](../../../docs/rules/database.md). Use the [conceptual model](../../../docs/DATABASE.md) to identify ownership questions. Check which tables actually exist before planning a migration.

Describe how old records acquire valid values, how mixed application versions will behave and what happens after an interrupted backfill. Identify ambiguous rows, destructive steps and the last recoverable point. For review-only requests, assess the plan without applying it.

**Completion evidence.** For implementation, verify the migration on an authorized disposable target with both empty and populated synthetic data. Compare ownership, row counts and affected historical values before and after. Check recovery or safe retry. For a plan, list expected assertions, rollout blockers and recovery options separately from executed checks.
