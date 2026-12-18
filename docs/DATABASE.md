# Studiry data design

English · [Русский](DATABASE.ru.md)

**Status · Conceptual model.** Personal workspace ownership is accepted under [D08](DECISIONS.md#d08-personal-workspace-access). The corresponding implementation and migration are pending integration. PostgreSQL and Prisma are the proposed persistence tools.

| Domain | Proposed relationships and ownership |
| --- | --- |
| Identity | Check direct ownership against the user from a verified session. Organization membership remains open. |
| Students | A student profile belongs to a workspace and can have subjects, rates, notes, group memberships and a learning history. Archiving should preserve records needed for prior lessons. |
| Lessons | A lesson has a teacher, participants, a scheduled interval and a status. A group's current roster may differ from the list of students who attended an earlier lesson. |
| Finance | Charges record amounts due and payments record amounts received. An allocation can associate a partial payment with an outstanding charge. |
| Learning | Plans, assignments, submissions and assessments reference the relevant lesson or learner. Permission-scoped metadata controls access to stored materials. |
| Copilot | Authorized structured learning records supply context. A generated suggestion needs teacher review before significant changes to those records. |

## Required invariants

- Scope protected reads and writes to the authenticated actor's authorized workspace and role. Verify related records share the required ownership before linking them.
- Enforce permitted lesson transitions and collision rules on the server, including concurrent edits. Define how a series change affects individual occurrences before implementing recurrence.
- Calculate charges and balances deterministically. **Proposed** — store the agreed price and currency on each charge so a new rate leaves past charges intact.
- Keep personal data to the minimum needed. Use synthetic data for fixtures. Access to student records must also constrain material downloads, reports and context sent to Copilot.

**TBD** — shared access and roles, currency and precision, time zones and recurrence exceptions, payment allocation policy, historical pricing, retention and deletion rules. Review each at its relevant milestone.
