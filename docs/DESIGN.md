# Studiry design brief

English · [Русский](DESIGN.ru.md)

**Status · Draft.** The brief establishes interface requirements. The final visual system and screens require separate founder approval.

Design for a teacher moving between a daily schedule, a student's record and a payment entry. Use consistent type, spacing and interaction states so a teacher can identify the next lesson or an outstanding balance at a glance. Linear and Notion are references for hierarchy and restraint.

| Requirement | Design review criterion |
| --- | --- |
| Light and dark themes | Text, controls, focus indicators and statuses remain legible across both themes. Pair status colors with text or icons. |
| Responsive layout | Start with desktop workflows. On narrow screens retain access to lesson details, actions and navigation. |
| Keyboard access | Provide meaningful labels, predictable focus order and visible focus. Offer a keyboard-accessible way to reschedule lessons alongside drag and drop. |
| Motion | Use short transitions to explain changes. Respect reduced-motion preferences. |
| RU/EN | Allow labels to wrap and layouts to accommodate both languages. Account for localized dates, times and amounts. |

## Interaction states

Design loading, empty, error and success states for each asynchronous workflow. When the student list is empty, show how to add the first student. If a save fails, keep the teacher's input and explain how to recover. After a successful save, make the updated record easy to find.

## Proposed palette

| Role | Candidate |
| --- | --- |
| Primary | `#6554DF` |
| Accent | `#A99AF5` |
| Dark | `#15151D` |
| Light | `#F5F5FA` |

**TBD** — type scale, semantic colors, contrast-tested foreground/background pairs, breakpoints, navigation and component tokens. Review these against an actual teacher workflow before approval.
