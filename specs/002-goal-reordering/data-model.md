# Data Model: Goal Reordering

## Entity: Goal

| Field | Type | Description | Constraints |
|---|---|---|---|
| id | string | Unique identifier for the goal | Generated on creation |
| title | string | Display title of the goal | Required, non-empty |
| endDate | string | ISO date string for the goal deadline | Required |
| completed | boolean | Whether the goal is in the completed column | Defaults to false |
| createdAt | string | ISO timestamp when the goal was created | Auto-generated |

## Relationships

- Active goals are displayed in a user-defined order that can be changed through drag-and-drop.
- Completed goals remain stored separately from the active ordering and are not part of the reorder operation.

## Validation Rules

- The title must not be empty.
- The end date must be a valid date.
- The active-goal order must be persisted whenever it changes.

## State Notes

- The current active list order is derived from the stored goal array and the completed flag.
- Reordering updates the array order for the active goals only.
