# Studiry backend rules

## Required

- Validate external inputs at the server boundary, including references and values from tools. Apply the [security rules](security.md) before returning protected data or making a change.
- Keep transport concerns out of domain decisions. Apply the same business rules whether a request comes from the UI or a Copilot tool.
- Centralize error handling. Return actionable validation and scheduling conflict information without leaking internal errors or another teacher's records.
- Keep related state consistent across failed or concurrent writes. A retry of a payment or lesson change must not silently duplicate its effect.

## Proposed

The [example request path](../ARCHITECTURE.md) illustrates responsibilities. Transport, validation library and error representation are open choices.
