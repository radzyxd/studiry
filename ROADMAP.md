# Studiry roadmap

English · [Русский](ROADMAP.ru.md)

Version numbers identify planned milestones. The founder can revise their scope and order. See [progress](docs/PROGRESS.md) for completed work and the [changelog](CHANGELOG.md) for release status.

| Milestone | Scope |
| --- | --- |
| v0.0.1 · Project Foundation | Inspect the repository and document teacher workflows, architecture, data ownership, security and design requirements. Set up the [agent harness](docs/AGENT-HARNESS.md) with eight rule sets, six project skills, routing checks, editorial guidance and an inactive command policy proposal. |
| v0.1.0 · Application Foundation | Initialize Next.js and strict TypeScript, connect PostgreSQL and Prisma, establish module boundaries, authentication and isolation between teachers. Introduce the base design system, application layout, automated tests and CI. |
| v0.2.0 · Student Management | Manage and archive student profiles, organize subjects and groups, set individual rates and durations, and record learning history. |
| v0.3.0 · Scheduling System | Introduce an interactive calendar with recurring individual and group lessons, drag and drop, rescheduling, cancellations, conflict checks, statuses and change history. |
| v0.4.0 · Financial Management | Track charges, full and partial payments and debt. Provide income analytics, forecasts and export. |
| v0.5.0 · Educational Workspace | Plan lessons, manage assignments and materials, record submissions and knowledge assessments, track progress and prepare learning reports. |
| v0.6.0 · Studiry Copilot | Introduce an LLM with authorized, structured student context and explicit tools. Draft plans, homework, topic suggestions and progress reports. Require user confirmation for significant changes. |
| v0.7.0 · Student Portal | Introduce student accounts and a limited parent role. Scope access to schedules, assignments, materials and progress. |
| v0.8.0 · Product Ecosystem | Add PWA support, notifications, RU/EN localization, import and export, and usability improvements. |
| v0.9.0 · Release Candidate | Test end to end, audit security, review performance and responsive behavior, fix defects and prepare documentation. |
| v1.0.0 · Public Release | Deploy to production, publish a demonstration with synthetic data, finish documentation and prepare the first public release. |

Dashboard summaries depend on student, lesson and payment records. **TBD** — when to introduce each widget and personalized recommendations.

**Approval gate.** Stop after each milestone. The founder must explicitly authorize the next stage. Agents manage integration into `develop` and `main`, version tags and GitHub Releases for approved work under the [standing GitHub authorization](AGENTS.md#github-ownership).
