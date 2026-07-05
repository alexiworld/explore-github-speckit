# Research: Goal Reordering

## Decisions

- Use the sortable library to implement drag-and-drop reordering for the active goals list.
- Keep the reorder interaction limited to active goals so completed goals remain grouped separately.
- Preserve the new order by updating the stored goal list in localStorage whenever the active-goal order changes.
- Use Tailwind CSS utilities to add clear drag states and insertion feedback without introducing extra styling libraries.

## Rationale

The feature is a focused UI interaction for a single-user local app, so a lightweight drag-and-drop library is the simplest path to a polished experience. The existing local-first storage model already supports persistence, so the reorder state can be saved without introducing servers or additional state management.

## Alternatives considered

- Building custom drag events from scratch: Rejected because the sortable library provides a more reliable interaction and reduces UI complexity.
- Reordering both active and completed goals together: Rejected because the spec requires completed goals to remain in their own section.
- Storing the order only in component state: Rejected because the clarified requirement is that the order should survive refreshes.
