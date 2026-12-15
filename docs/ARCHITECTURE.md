# Studiry architecture

**Accepted direction.** Build a modular monolith in strict TypeScript. Organize modules by domain and keep server code separate from client code. Add infrastructure only when an approved workflow needs it. Application development begins after Project Foundation.

## Proposed boundaries

| Area | Responsibility |
| --- | --- |
| Identity and workspace access | Resolve the authenticated actor, workspace membership and permissions on the server. |
| Students | Own profiles, subjects, groups, teacher notes and individual teaching terms. |
| Scheduling | Own lessons, recurrence, conflict detection, rescheduling and status transitions. |
| Finance | Own charges, payments, balances, forecasts and reconciliation rules. |
| Learning | Own lesson plans, homework, materials, assessments and progress records. |
| Copilot | Assemble authorized context, prepare drafts and invoke narrowly defined application operations. |

**Proposed request path.** To move a lesson, a teacher submits the lesson reference and a new time. The server validates the input, identifies the teacher from the session and looks up the lesson in a workspace the teacher can access. Scheduling checks for conflicts and verifies that the lesson's status permits the move. It saves the new time and the history entry together. A typed result lets the UI show either the saved time or a conflict. Copilot tools would use the same operation.

**Proposed composition.** Dashboard and portal queries return only the records the user may see. Keep presentation and transport separate from business rules and persistence. Handle errors centrally so users can correct invalid input or resolve a conflict without seeing private data or internal details. Use unit tests for deterministic rules and integration or browser tests for critical workflows and teacher isolation.

## Review before initialization

The [README](../README.md) lists the proposed tools. Verify runtime and dependency compatibility during authorized v0.1.0 work. **TBD** — physical module layout, session and membership model, transaction boundaries, deployment topology and package manager. Significant choices require founder approval in [DECISIONS.md](DECISIONS.md).
