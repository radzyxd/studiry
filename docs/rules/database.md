# Studiry database rules

## Required

- Apply the ownership invariants in [the data design](../DATABASE.md) to joins, nested writes, bulk operations and backfills. Reject associations that cross an unauthorized workspace boundary.
- Check existing records before introducing required fields or changing relationships. Flag rows with unclear ownership or uncertain historical values and resolve them before enforcing a constraint.
- Identify data loss and recovery options before applying a migration. Treat a database reset as destructive even when it would simplify a failed migration.

## Proposed

PostgreSQL, Prisma and the conceptual relationships are candidates. Schema names, migration commands, money precision, time-zone representation and retention policies are TBD.
