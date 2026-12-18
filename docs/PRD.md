# Studiry product requirements

English · [Русский](PRD.ru.md)

**Status · Draft.** The founder set the product direction. Detailed workflows, acceptance criteria and business policies still need review.

## Users and outcomes

Before a lesson, a tutor needs to know who's next, what the student worked on last time and whether the lesson is paid for. Small education organizations need to answer the same questions across several teachers' schedules. Studiry will connect these records while keeping each teacher's data isolated. Organization-wide sharing rules are TBD.

Students will use a portal to see their schedule, homework, materials and progress. Parents will eventually have limited access for linked learners. The primary interface languages are Russian and English.

## Planned teacher workflows

| Workflow | Intended outcome |
| --- | --- |
| Start the day | See the next lessons, active students, outstanding balances, unfinished tasks and relevant recommendations on the dashboard. |
| Enroll a student | Record subjects, level, rate, lesson length and group membership. Keep notes on strengths, difficulties and covered topics. Archive the profile when teaching ends. |
| Schedule teaching | Create individual or group lessons and repeating series. Detect conflicts, move or cancel a lesson and retain its change history. |
| Reconcile a payment | Compare the amount due with payments received, including partial payments. Track expected income separately from money received and export financial records. |
| Continue a learning plan | Review a student's last lesson and submitted work, choose the next topic, attach material and track progress over time. |
| Use Copilot | Select a student and request a draft informed by authorized learning records. Review the proposed work and confirm significant changes before they take effect. |

Core scheduling, accounting and teaching workflows must remain usable without AI. Student context belongs in the application's structured database. Telegram integration and bots are outside the product scope.

## Questions for founder review

- **TBD** — which roles in a small organization may share students or edit another teacher's records?
- **TBD** — which cancellation and attendance policies determine the charge for a lesson?
- **TBD** — what information may appear in parent reports, and how is the parent–student relationship verified?
- **TBD** — which fields and actions belong on the first dashboard as domain modules become available?

Delivery sequence and approval gates are in the [roadmap](../ROADMAP.md).
