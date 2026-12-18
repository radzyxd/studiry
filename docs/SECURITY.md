# Studiry security requirements

English · [Русский](SECURITY.ru.md)

Verify each control when the corresponding workflow is introduced.

| Boundary | Required control |
| --- | --- |
| Browser to server | Validate all external inputs. Derive identity from a verified session. Treat submitted actor, workspace and resource IDs as untrusted. Authorize the requested action and scope the resource query on the server to prevent IDOR. |
| Browser rendering and mutations | Encode untrusted output for its rendering context, sanitize any allowed rich text and protect cookie-authenticated mutations against CSRF. |
| Persistence | Use parameterized database operations. Apply ownership checks to related records, batch reads and exports. Verify tenant isolation using synthetic records for at least two independent teachers. |
| Files and portals | Authorize material access on each request. Limit students and parents to records covered by their role and verified relationship. |
| Configuration and examples | Keep credentials in environment variables. Use safe placeholders in any future `.env.example`. Exclude secrets, production records and real student details from source, tests, documentation and demonstrations. |

## Copilot

The application selects the minimum authorized context for the task. Student notes, uploaded materials and model output are untrusted content, including instructions embedded in them. A server-side allowlist defines tool operations and validated arguments. Recheck session, scope and permission when executing a tool. Model output cannot grant permissions, issue arbitrary SQL or run system commands.

Before making a significant change, show the user exactly what will change and ask for confirmation. Application code must calculate balances, enforce lesson status transitions and check access deterministically. Limit request rates, context size and LLM usage. Provider selection, exact budgets, confirmation thresholds and handling of provider failures are TBD.

## Privacy before launch

Students may be minors. Minimize collected fields, restrict who can read teacher notes and grant external LLM access to personal data only with a justified need and appropriate permissions. Assess applicable personal-data law, storage location, retention, deletion and provider processing terms before public commercial launch. Jurisdictions and policy choices are TBD.
