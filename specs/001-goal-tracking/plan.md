# Implementation Plan: Goal Tracking Initial Page

**Branch**: `001-goal-tracking` | **Date**: 2026-07-04 | **Spec**: [specs/001-goal-tracking/spec.md](specs/001-goal-tracking/spec.md)

**Input**: Feature specification from `/specs/001-goal-tracking/spec.md`

## Summary

Build a single-page “doit” goal tracker in the existing Next.js app with a split view for active and completed goals, a modal-based goal creator, checkbox-driven completion actions, urgency highlighting for deadlines within three days, and browser persistence through local storage. The experience will use Tailwind CSS theme tokens for a soft pastel palette and shadcn-style primitives for a polished but lightweight UI.

## Technical Context

**Language/Version**: TypeScript with Next.js 16.2.10 and React 19.2.4.

**Primary Dependencies**: Next.js, React, Tailwind CSS 4, date-fns, and shadcn-style UI primitives for dialog, button, checkbox, and card elements.

**Storage**: Browser localStorage for the goal list, with state restored on page load and saved on updates.

**Validation**: Manual walkthroughs, review checklist, and direct inspection only; automated testing is prohibited by the project constitution.

**Target Platform**: Modern web browsers on desktop and mobile.

**Project Type**: Web application.

**Performance Goals**: Fast interaction for a single-user local experience with no server dependency.

**Constraints**: Keep the interface simple, responsive, and lightweight; avoid adding unnecessary dependencies; no automated test infrastructure.

**Scale/Scope**: Initial version supports a single user managing a small to medium set of personal goals in a single browser session.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Clean Code: Pass — the page will use a small set of clearly named components and simple state handling.
- Simple UX: Pass — the primary flows are goal review, goal completion, and goal creation with minimal friction.
- Responsive Design: Pass — the two-column layout will adapt to smaller screens while preserving the core actions.
- Minimal Dependencies: Pass — the feature relies on the existing Next.js/Tailwind stack plus only the minimal helper dependencies needed for date formatting and UI primitives.
- No Testing: Pass — no automated tests will be introduced; validation will be manual.

## Project Structure

### Documentation (this feature)

```text
specs/001-goal-tracking/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── contracts/ (not required for this internal UI feature)
```

### Source Code (repository root)

```text
app/
├── page.tsx
├── globals.css
└── components/
    ├── goal-board.tsx
    ├── goal-form-modal.tsx
    └── goal-card.tsx
```

**Structure Decision**: The feature will stay within the existing Next.js app router structure, with page-level orchestration in app/page.tsx and focused UI components in app/components/ for clarity and reuse.

## Complexity Tracking

No constitution violations require justification.
