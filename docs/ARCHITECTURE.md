# Studiry architecture

English · [Русский](ARCHITECTURE.ru.md)

**Accepted direction.** Build a modular monolith in strict TypeScript. Organize modules by domain and keep server code separate from client code. Add infrastructure only when an approved workflow needs it. The first teacher journey is approved under [D08](DECISIONS.md#d08-personal-workspace-access).

## Proposed boundaries

| Area | Responsibility |
| --- | --- |
| Identity and workspace access | Resolve the authenticated actor and check workspace ownership and permissions on the server. |
| Students | Own profiles, subjects, groups, teacher notes and individual teaching terms. |
| Scheduling | Own lessons, recurrence, conflict detection, rescheduling and status transitions. |
| Finance | Own charges, payments, balances, forecasts and reconciliation rules. |
| Learning | Own lesson plans, homework, materials, assessments and progress records. |
| Copilot | Assemble authorized context, prepare drafts and invoke narrowly defined application operations. |

**Proposed request path.** To move a lesson, a teacher submits the lesson reference and a new time. The server validates the input, identifies the teacher from the session and looks up the lesson in a workspace the teacher can access. Scheduling checks for conflicts and verifies that the lesson's status permits the move. It saves the new time and the history entry together. A typed result lets the UI show either the saved time or a conflict. Copilot tools would use the same operation.

**Proposed composition.** Dashboard and portal queries return only the records the user may see. Keep presentation and transport separate from business rules and persistence. Handle errors centrally so users can correct invalid input or resolve a conflict without seeing private data or internal details. Use unit tests for deterministic rules and integration or browser tests for critical workflows and teacher isolation.

## First teacher journey and review

The first journey uses direct workspace ownership under D08. Resolve the teacher from a verified session and apply the owner filter to reads and writes, including direct resource requests. The implementation is pending integration in [issue #4](https://github.com/radzyxd/studiry/issues/4). The [README](../README.md) lists proposed tools. Shared membership, future module boundaries and deployment topology remain open.
