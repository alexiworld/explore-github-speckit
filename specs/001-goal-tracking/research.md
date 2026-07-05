# Research: Goal Tracking Initial Page

## Decisions

- Use a single-page client-side experience in the existing Next.js app router for the initial goal tracker.
- Persist goals in browser localStorage so the list survives refreshes without introducing a backend.
- Use Tailwind CSS theme tokens via @theme for a pastel light palette and responsive layout styling.
- Use date-fns for relative deadline formatting and date calculations.
- Keep UI primitives lightweight by using shadcn-style components for dialog, button, checkbox, and card patterns rather than introducing a larger component library.

## Rationale

The application is a personal productivity UI with no server requirements, so a local-first architecture is the simplest and most appropriate approach. Tailwind theme tokens and shadcn-style components align with the requested visual design and maintain minimal dependency overhead while staying within the constitution.

## Alternatives considered

- Server-side persistence with a database: Rejected because the feature is a simple single-user experience and would add unnecessary complexity.
- Custom CSS without Tailwind theme tokens: Rejected because the request explicitly calls for a modern pastel theme and Tailwind styling is already part of the stack.
- Full shadcn component package installation: Rejected in favor of lightweight, selective UI primitives to stay within the minimal-dependencies rule.
