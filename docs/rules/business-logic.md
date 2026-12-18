# Studiry business logic rules

## Required

- Use deterministic application logic for lesson transitions, collision checks and money. Keep language model suggestions outside the decision path.
- Distinguish rescheduling a single occurrence from editing a series. Apply the approved conflict and status rules to the affected occurrences and preserve change history.
- Track charges, payments received and forecast income separately. A partial payment reduces the outstanding balance only by the amount credited.
- Use actual business operations for shipped behavior. Keep examples and fixtures confined to documentation, tests or identified demonstrations.

## TBD

The [product questions](../PRD.md) include cancellation charges and attendance policy. Resolve relevant gaps such as rounding, recurrence exceptions or allocation of a payment across lessons before encoding a default.
