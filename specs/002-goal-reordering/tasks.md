# Tasks: Goal Reordering

**Input**: Design documents from `/specs/002-goal-reordering/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md

**Validation**: Manual walkthroughs and direct inspection only; no automated tests are permitted.

## Phase 1: Setup

- [ ] T001 Create or update the feature implementation plan artifacts in specs/002-goal-reordering/
- [ ] T002 Install the sortable library dependency for drag-and-drop interactions

## Phase 2: Foundational

- [ ] T003 Review the existing goal state flow in app/page.tsx and identify the active-goal ordering point
- [ ] T004 Update the shared goal data shape in app/page.tsx and related components to support reordering state without affecting completed goals

## Phase 3: User Story 1 - Reorder active goals (Priority: P1)

**Goal**: Allow users to reorder active goals and have the new order persist.

**Independent Validation**: A user can drag an active goal above or below another active goal and see the new order immediately and after a refresh.

### Implementation

- [ ] T005 [P] [US1] Add drag-and-drop list behavior to the active goals list in app/components/goal-board.tsx
- [ ] T006 [US1] Reorder the active-goal array in app/page.tsx when a drag operation completes
- [ ] T007 [US1] Persist the reordered active-goal order to local storage from app/page.tsx
- [ ] T008 [US1] Preserve the existing completion and deletion actions while the list is reordered

## Phase 4: User Story 2 - Understand where a goal will land (Priority: P2)

**Goal**: Make the drag interaction clear and predictable.

**Independent Validation**: A user can drag a goal and see a clear visual target before dropping it.

### Implementation

- [ ] T009 [P] [US2] Add drag styling and insertion feedback in app/components/goal-board.tsx and app/components/goal-card.tsx
- [ ] T010 [US2] Ensure the active list updates smoothly without shifting completed goals or breaking the layout

## Phase 5: User Story 3 - Reorder without disrupting completed goals (Priority: P2)

**Goal**: Keep completed goals separate and stable during active-goal reordering.

**Independent Validation**: Reordering active goals leaves completed goals unchanged in their own section.

### Implementation

- [ ] T011 [US3] Keep completed-goal rendering and ordering isolated from the active-goal reorder flow in app/page.tsx
- [ ] T012 [US3] Verify the completed goals board remains unchanged while the active list is reordered

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T013 [P] Refine Tailwind styling for drag states, spacing, and responsive behavior in app/components/goal-board.tsx and app/components/goal-card.tsx
- [ ] T014 Review the full flow manually in the browser and confirm the reorder, persistence, and completed-goal behavior work together
