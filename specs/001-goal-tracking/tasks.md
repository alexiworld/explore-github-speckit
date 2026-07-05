# Tasks: Goal Tracking Initial Page

**Input**: Design documents from `/specs/001-goal-tracking/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Validation**: Implementation and manual validation only. No automated tests are permitted by the project constitution.

**Organization**: Tasks are grouped by user story to enable independent implementation and independent validation of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create the initial app structure for the goal tracker in app/page.tsx and app/components/
- [ ] T002 Add the required dependency for date formatting in package.json and install it
- [ ] T003 [P] Add Tailwind theme tokens and base pastel styling in app/globals.css

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [ ] T004 Create the shared goal data model and local storage helpers in app/components/ or app/page.tsx
- [ ] T005 [P] Define the main layout shell and responsive two-column structure in app/page.tsx
- [ ] T006 [P] Create reusable UI primitives for cards, buttons, checkboxes, and dialog styling in app/components/

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Review active and completed goals (Priority: P1) 🎯 MVP

**Goal**: Show active and completed goals clearly, including urgency highlighting and remaining-day counts.

**Independent Validation**: A user can open the page and accurately see active goals, completed goals, and urgency states without guidance.

### Validation for User Story 1

- [ ] T007 [US1] Review the main page in the browser and confirm the split between active and completed goals is clear
- [ ] T008 [US1] Review the urgency highlighting for goals within three days of their deadline

### Implementation for User Story 1

- [ ] T009 [P] [US1] Create the goal card component in app/components/goal-card.tsx
- [ ] T010 [US1] Render active goals with remaining-day counts in app/page.tsx
- [ ] T011 [US1] Render completed goals in the right-hand column in app/page.tsx
- [ ] T012 [US1] Add deadline urgency styling for goals within three days in app/components/goal-card.tsx

**Checkpoint**: At this point, User Story 1 should be fully functional and independently validatable

---

## Phase 4: User Story 2 - Manage goal completion and removal (Priority: P1)

**Goal**: Let users complete goals and choose to move them to completed or delete them permanently.

**Independent Validation**: A user can check a goal and immediately choose to move it to completed or delete it without confusion.

### Validation for User Story 2

- [ ] T013 [US2] Review the completion flow in the browser and confirm the actions are obvious and usable
- [ ] T014 [US2] Confirm completed goals appear in the completed column after the move action

### Implementation for User Story 2

- [ ] T015 [P] [US2] Add checkbox and action controls to the goal card component in app/components/goal-card.tsx
- [ ] T016 [US2] Implement the move-to-completed action in app/page.tsx
- [ ] T017 [US2] Implement the delete action in app/page.tsx
- [ ] T018 [US2] Persist goal updates to localStorage in app/page.tsx

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Create a new goal (Priority: P2)

**Goal**: Let users open a modal, create a new goal, and see it appear in the active list.

**Independent Validation**: A user can create a goal successfully from the main page with a title and end date.

### Validation for User Story 3

- [ ] T019 [US3] Review the modal flow in the browser and confirm the creation experience is clear
- [ ] T020 [US3] Confirm a new goal appears in the active list with the correct remaining days

### Implementation for User Story 3

- [ ] T021 [P] [US3] Create the modal form component in app/components/goal-form-modal.tsx
- [ ] T022 [US3] Add the add-goal button and modal trigger in app/page.tsx
- [ ] T023 [US3] Implement goal creation validation and save handling in app/page.tsx
- [ ] T024 [US3] Add the new goal to the active list and persist it to localStorage in app/page.tsx

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T025 [P] Refine the pastel light theme and spacing across the page in app/globals.css and app/page.tsx
- [ ] T026 Improve responsive behavior for smaller screens in app/page.tsx
- [ ] T027 Update the page copy and empty states for a polished first-run experience in app/page.tsx
- [ ] T028 Run a manual walkthrough against the quickstart scenarios in specs/001-goal-tracking/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently validatable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently validatable

### Parallel Opportunities

- Setup tasks T002 and T003 can run in parallel
- Foundational tasks T005 and T006 can run in parallel
- User Story 1 implementation tasks T009 and T010 can be worked in parallel where practical
- User Story 3 modal creation tasks T021 and T022 can be worked in parallel
