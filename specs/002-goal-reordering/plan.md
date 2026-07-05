# Implementation Plan: Goal Reordering

**Branch**: `002-goal-reordering` | **Date**: 2026-07-05 | **Spec**: [specs/002-goal-reordering/spec.md](specs/002-goal-reordering/spec.md)

**Input**: Feature specification from `/specs/002-goal-reordering/spec.md`

## Summary

Add drag-and-drop reordering for active goals in the existing goal tracker. The experience will use the sortable library for list interactions, Tailwind CSS for styling, and the existing localStorage-based goal persistence to save the reordered list across refreshes.

## Technical Context

**Language/Version**: TypeScript with Next.js 16.2.10 and React 19.2.4.

**Primary Dependencies**: Next.js, React, Tailwind CSS 4, date-fns, and the sortable library for drag-and-drop list reordering.

**Storage**: Browser localStorage for the goal list, including the active-goal order, so the arrangement survives refreshes.

**Validation**: Manual walkthroughs, review checklist, and direct inspection only; automated testing is prohibited by the project constitution.

**Target Platform**: Modern web browsers on desktop and mobile.

**Project Type**: Web application.

**Performance Goals**: Smooth list interaction for a small personal goal list with no server dependency.

**Constraints**: Keep the interaction simple and lightweight, avoid adding unnecessary dependencies beyond the sortable library, and preserve the existing completion and deletion flows.

**Scale/Scope**: Single-user local experience with a modest number of active goals in a single browser.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Clean Code: Pass — the feature will be implemented with focused state updates and a small set of UI components.
- Simple UX: Pass — the reorder flow will be direct and visible, with minimal extra controls.
- Responsive Design: Pass — the list interaction will remain usable on smaller screens and preserve the existing layout.
- Minimal Dependencies: Pass — the sortable library is the only new dependency and it directly supports the requested interaction.
- No Testing: Pass — no automated tests will be introduced; validation will be manual.

## Project Structure

### Documentation (this feature)

```text
specs/002-goal-reordering/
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

**Structure Decision**: The feature will remain inside the existing Next.js app router structure, with the drag-and-drop behavior added in the goal list rendering path in app/page.tsx and app/components/goal-board.tsx.

## Complexity Tracking

No constitution violations require justification.
