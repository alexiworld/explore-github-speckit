# Feature Specification: Goal Reordering

**Feature Branch**: `002-goal-reordering`

**Created**: 2026-07-05

**Status**: Draft

**Input**: User description: "drag and drop - let's make it so that users can reorder goals by dragging and dropping them above or below other goals in the list."

## User Scenarios & Validation *(mandatory)*

## Clarifications

### Session 2026-07-05
- Q: Should reordered active goals persist after refreshes and later visits? → A: Persist the reordered active-goal list in local storage across refreshes.

### User Story 1 - Reorder active goals (Priority: P1)

A user can change the order of goals in the active list so the most important goals appear where they want them.

**Why this priority**: This is the main value of the feature and makes the list feel organized and personal.

**Independent Validation**: A user can pick up one goal and place it above or below another goal in the active list and immediately see the new arrangement.

**Acceptance Scenarios**:

1. **Given** active goals are visible, **When** the user drags one goal to a new position above or below another goal, **Then** the goal appears in that new position.
2. **Given** a goal has been moved, **When** the user views the list again, **Then** the new order remains in place until the user changes it again.
3. **Given** the user refreshes the page, **When** they return to the app, **Then** the reordered active-goal list is still present.

---

### User Story 2 - Understand where a goal will land (Priority: P2)

A user can see a clear target for where the goal will be positioned while dragging it.

**Why this priority**: Clear placement feedback prevents confusion and makes the interaction feel deliberate.

**Independent Validation**: A user can drag a goal and see a clear indication of where it will be inserted before releasing it.

**Acceptance Scenarios**:

1. **Given** a goal is being dragged, **When** the user moves it near another goal, **Then** the interface indicates the insertion point.
2. **Given** a goal is dropped, **When** the interaction completes, **Then** the item appears in the intended location without unexpected jumps.

---

### User Story 3 - Reorder without disrupting completed goals (Priority: P2)

A user can reorganize active goals without affecting the completed goals area.

**Why this priority**: The feature should improve the active list experience without making the completed section feel unstable.

**Independent Validation**: A user can reorder active goals while completed goals remain in their own section and are not unintentionally moved.

**Acceptance Scenarios**:

1. **Given** both active and completed goals are visible, **When** the user reorders active goals, **Then** only the active list changes.
2. **Given** a completed goal is present, **When** the user performs a reorder in the active list, **Then** the completed section remains unchanged.

---

### Edge Cases

- What happens if a user drops a goal in the same position it already occupies?
- What happens if a user tries to reorder the list when there are only one or two goals?
- What happens if a goal is reordered while the user is also completing or deleting goals?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The application MUST allow a user to change the order of active goals by dragging one goal and dropping it above or below another goal.
- **FR-002**: The application MUST provide clear visual feedback that shows where a dragged goal will be placed before it is dropped.
- **FR-003**: The application MUST update the displayed order of active goals immediately after a successful drop.
- **FR-004**: The application MUST preserve the user’s chosen goal order so it remains consistent until the user changes it again.
- **FR-005**: The application MUST persist the reordered active-goal list in local storage so the order survives refreshes and later visits.
- **FR-006**: The application MUST keep completed goals in their own area and MUST NOT reorder them as part of active-goal reordering.
- **FR-007**: The reorder interaction MUST remain understandable and usable on common screen sizes, including smaller screens.
- **FR-008**: The application MUST support reordering without causing the user to lose the ability to complete or delete goals.

### Key Entities *(include if feature involves data)*

- **Goal**: A user-defined target with a title, an end date, a status, and a position in the active list.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time user can reorder two goals in under 15 seconds without guidance.
- **SC-002**: At least 90% of first-time users can complete a reorder on their first attempt.
- **SC-003**: Users can understand the placement of a dragged goal before releasing it without needing assistance.
- **SC-004**: The active goals list remains easy to scan and manage after reordering on mobile and desktop screens.
- **SC-005**: A reordered active-goal list remains available after a page refresh.

## Assumptions

- Reordering applies to active goals only; completed goals remain grouped separately.
- The feature is intended to support simple list organization rather than complex multi-list or nested sorting.
- Goal order should feel stable and predictable so users can rely on it across repeated visits.
- The persisted order is expected to be stored locally in the browser for the current user.
