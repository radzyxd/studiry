# Studiry

English · [Русский](README.ru.md)

*Less routine. More teaching.*

I’m building Studiry for private tutors, teachers and small education organizations. Before a lesson, a teacher should be able to see what the student covered last time, check their homework and pick the next topic. The same workspace will track schedules and payments. Teachers will be able to do all of this without AI.

**v0.1.0 · Application Foundation is in progress.** The project foundation and roadmap are on `main`. I approved the first teacher journey: sign in, open a personal workspace, rename it and sign out. The implementation is being prepared for integration in [issue #4](https://github.com/radzyxd/studiry/issues/4). The default branch currently contains project documentation and contributor guidance. The licensing model is still open.

## Planned workflows

| Area | What the teacher or learner will be able to do |
| --- | --- |
| Dashboard | Review upcoming lessons, active students, outstanding balances, tasks and recommendations. |
| Students | Manage profiles, groups, subjects, individual rates and learning history. |
| Scheduling | Arrange recurring individual and group lessons, detect overlaps and track changes. |
| Finance | Record full and partial payments, reconcile balances and review expected income. |
| Educational workspace | Plan lessons, assign work, share materials and track progress. |
| Studiry Copilot | Draft lesson plans, homework and parent reports using student records the teacher may access. Teachers confirm significant changes. |
| Student portal | Give students access to their own schedule, materials, assignments and progress. A limited parent role is planned. |

Studiry is planned as a responsive web app in Russian and English. The roadmap includes installable PWA support in v0.8.0.

## Proposed stack

| Layer | Candidates for v0.1.0 compatibility review |
| --- | --- |
| Application | TypeScript, Node.js, Next.js App Router, React |
| Data and identity | PostgreSQL, Prisma ORM, Better Auth, Zod |
| Interface | Tailwind CSS, shadcn/ui, Motion, Recharts, FullCalendar |
| AI and files | Vercel AI SDK, S3-compatible storage |
| Verification and operations | Vitest, Playwright, Docker Compose, GitHub Actions, Caddy |

The architecture follows a modular monolith. I will introduce tools as their approved workflows take shape. The first implementation is still awaiting integration.

## Project documents

| Document | Purpose |
| --- | --- |
| [Roadmap](ROADMAP.md) · [Русский](ROADMAP.ru.md) | Milestone scope and approval gates |
| [Product requirements](docs/PRD.md) · [Русский](docs/PRD.ru.md) | Users, outcomes and intended workflows |
| [Architecture](docs/ARCHITECTURE.md) · [Русский](docs/ARCHITECTURE.ru.md) | Module boundaries and server responsibilities |
| [Data design](docs/DATABASE.md) · [Русский](docs/DATABASE.ru.md) | Ownership, domain relationships and open modeling questions |
| [Design brief](docs/DESIGN.md) · [Русский](docs/DESIGN.ru.md) | Interface direction and interaction requirements |
| [Security](docs/SECURITY.md) · [Русский](docs/SECURITY.ru.md) | Trust boundaries, privacy and AI constraints |
| [Decision log](docs/DECISIONS.md) · [Русский](docs/DECISIONS.ru.md) | Accepted constraints and proposals awaiting review |
| [Progress](docs/PROGRESS.md) · [Русский](docs/PROGRESS.ru.md) | Repository baseline, completed work and next steps |
| [Agent instructions](AGENTS.md) | Project constraints and skill selection |
| [Rule index](RULES.md) | Task-specific development guidance |
| [Harness checks](docs/AGENT-HARNESS.md) | Skill selection scenarios and command policy verification |
| [Changelog](CHANGELOG.md) · [Русский](CHANGELOG.ru.md) | Changes awaiting release and future release history |
