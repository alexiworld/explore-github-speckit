<!--
Sync Impact Report
Version change: 1.0.0 -> 1.0.1
Modified principles: Clean Code Discipline -> Clean Code, Simple UX, Responsive Design, Minimal Dependencies (wording tightened)
Added sections: none
Removed sections: none
Templates requiring updates: .specify/templates/plan-template.md ✅ updated, .specify/templates/spec-template.md ✅ updated, .specify/templates/tasks-template.md ✅ updated
Follow-up TODOs: none
-->

# doit-speckit Constitution

## Core Principles

### I. Clean Code
Code MUST be readable, minimal, and maintainable. Components and pages MUST use clear names, straightforward structure, and single-purpose modules. Complexity MUST be justified by user value and avoided when simpler solutions suffice.

### II. Simple UX
The user experience MUST be intuitive, direct, and low-friction. Interfaces MUST minimize unnecessary choice, keep primary actions obvious, and present information in the clearest path to completion.

### III. Responsive Design
All user-facing layouts MUST work well across mobile, tablet, and desktop viewports. Responsive behavior MUST be implemented with Tailwind CSS utilities and MUST preserve readability, spacing, and navigation at every size.

### IV. Minimal Dependencies
The project MUST use only the stack declared in package.json: Next.js 16.2.10, React 19.2.4, and Tailwind CSS ^4. New dependencies MUST be avoided unless they are essential, justified, and approved. Built-in framework capabilities MUST be preferred over extra packages.

## Technology Constraints
- The application MUST be built with Next.js 16.2.10.
- The UI runtime MUST be React 19.2.4.
- Styling and responsive layout MUST use Tailwind CSS ^4 from package.json.
- No additional client-side framework, CSS-in-JS library, state-management library, or build processor may be introduced without explicit approval.

## Development Workflow
No automated testing is permitted under any circumstances. Unit tests, integration tests, and end-to-end tests MUST NOT be added, created, or maintained.
- Validation MUST come from manual walkthroughs, code review, and direct inspection of the implemented experience.
- Changes MUST be reviewed for clarity, UX simplicity, responsiveness, and dependency minimalism.
- This constitution supersedes any prior guidance that suggests adding test scaffolding or test automation.

## Governance
This constitution supersedes other development guidance in this repository.
- Every dependency addition requires explicit approval and a written rationale.
- Design and implementation decisions MUST align with the core principles before merge.
- Amendments require a documented change summary and a version update.
- PR reviewers MUST enforce compliance and reject work that violates the constitution.

**Version**: 1.0.1 | **Ratified**: 2026-07-03 | **Last Amended**: 2026-07-04

