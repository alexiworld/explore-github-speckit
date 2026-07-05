# Data Model: Goal Tracking Initial Page

## Entity: Goal

| Field | Type | Description | Constraints |
|---|---|---|---|
| id | string | Unique identifier for the goal | Generated on creation |
| title | string | Display title of the goal | Required, non-empty |
| endDate | string | ISO date string for the goal deadline | Required |
| completed | boolean | Whether the goal is in the completed column | Defaults to false |
| createdAt | string | ISO timestamp when the goal was created | Auto-generated |

## Relationships

- A goal is always displayed in either the active list or the completed list depending on its completed flag.
- The app does not model users, categories, or persistence beyond the browser local storage entry.

## Validation Rules

- The title must not be empty.
- The end date must be a valid date.
- Completed goals remain stored and can be moved back to active only if the product later expands the flow; for this initial version, they stay in the completed list.

## State Notes

- Active goals calculate remaining days until the end date.
- Goals within three days of their deadline are marked urgent in the UI.
