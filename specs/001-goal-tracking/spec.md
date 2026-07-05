# Feature Specification: Goal Tracking Initial Page

**Feature Branch**: `001-goal-tracking`

**Created**: 2026-07-04

**Status**: Draft

**Input**: User description: "initial page setup - this application should be a goal tracking web app called 'doit'. There should be two columns - a left one where current goals are shown, along with how many days left the user has to achieve the goal, and a right one where completed goals are. Each goal can be checked using a checkbox, and then either moved to the completed column or permanently deleted. To add new goals, a user can click on a button to open a new goal form in a modal (title and end date fields). Goals reaching their end date (within 3 days) are highlighted. Let's use a modern light theme with fun pastel colours."

## User Scenarios & Validation *(mandatory)*

### User Story 1 - Review active and completed goals (Priority: P1)

A user opens the app and immediately understands which goals are still active and which ones have already been completed.

**Why this priority**: This is the core value of the experience and the first thing a visitor should be able to do without confusion.

**Independent Validation**: A user can open the page and clearly identify current goals on the left and completed goals on the right without needing guidance.

**Acceptance Scenarios**:

1. **Given** the user has opened the app, **When** they view the main page, **Then** they see a clear split between current goals and completed goals.
2. **Given** a goal has an upcoming deadline, **When** the user views the list, **Then** that goal is visually highlighted when it is within three days of its end date.

---

### User Story 2 - Manage goal completion and removal (Priority: P1)

A user can mark a goal as complete and then immediately choose to move it to the completed column or remove it permanently.

**Why this priority**: Goal completion and cleanup are central actions that determine whether the experience feels useful and manageable.

**Independent Validation**: A user can take a goal from the active list to a completed state or remove it without ambiguity.

**Acceptance Scenarios**:

1. **Given** an active goal is visible, **When** the user checks its checkbox, **Then** the user sees immediate actions to move it to the completed column or delete it permanently.
2. **Given** a goal has been moved to completed, **When** the user views the app, **Then** it appears in the completed goals area.

---

### User Story 3 - Create a new goal (Priority: P2)

A user can add a new goal from the main page using a simple modal form.

**Why this priority**: Adding goals is essential to the app’s usefulness, but it depends on the core viewing and management experience already being clear.

**Independent Validation**: A user can open the goal creation form, enter a title and end date, and create a new goal without friction.

**Acceptance Scenarios**:

1. **Given** the user is on the main page, **When** they choose to add a goal, **Then** a modal opens with fields for title and end date.
2. **Given** the user submits a valid new goal, **When** the modal closes, **Then** the goal appears in the current goals area with the correct remaining time information.

---

### Edge Cases

- What happens if a goal already passed its end date?
- How does the app handle a goal that is marked complete and then deleted?
- What happens if a user attempts to create a goal without a title or end date?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The application MUST present a goal tracking experience named "doit" with two clearly separated sections for current and completed goals.
- **FR-002**: The current goals section MUST show each active goal and the number of days remaining until its end date.
- **FR-003**: The completed goals section MUST show goals that have been completed by the user.
- **FR-004**: Each goal MUST provide a checkbox-based action that allows the user to mark it as complete.
- **FR-005**: When a goal is marked complete, the user MUST be able to move it into the completed goals section or permanently delete it through immediate actions shown in the UI.
- **FR-006**: The app MUST provide a way to create a new goal through a modal form that accepts a title and an end date.
- **FR-007**: Goals that are within three days of their end date MUST be visually highlighted to communicate urgency.
- **FR-008**: The interface MUST use a modern light theme with soft pastel colours that feel friendly and approachable.
- **FR-009**: The interface MUST remain understandable and usable on common screen sizes, including smaller screens.

### Key Entities

- **Goal**: A user-defined target with a title, an end date, a current status of active or completed, and a visible countdown to its deadline.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time user can create a goal and move it into the completed area in under 2 minutes.
- **SC-002**: At least 90% of first-time users can find the active goals, completed goals, and goal creation action without assistance.
- **SC-003**: Goals that are within three days of their end date are consistently identified as urgent by the interface.
- **SC-004**: The main page remains easy to use across mobile and desktop screen sizes without hiding the core actions.

## Assumptions

- The initial experience is intended for a single user working within a single browser session.
- The main page is the primary entry point for the experience.
- Goal creation and management are expected to be simple and lightweight for the initial version.
