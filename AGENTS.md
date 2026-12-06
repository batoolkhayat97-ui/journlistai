# Project Development Rules

## General Rules
- Inspect the existing codebase before making changes.
- Use the relevant installed skills for every task.
- Follow the existing project architecture.
- Do not modify unrelated files or features.
- Avoid unnecessary dependencies.
- Do not duplicate existing components.

## Code Quality
- Write clean, reusable, and maintainable code.
- Follow React best practices.
- Optimize performance and avoid unnecessary re-renders.
- Handle errors and edge cases properly.

## UI/UX
- Preserve the existing design system.
- Match provided reference images accurately.
- Ensure responsive layouts.
- Maintain consistent colors, spacing, and typography.
- Do not redesign existing pages unless requested.

## Testing
- Test all implemented functionality.
- Use Vitest and jsdom for current frontend verification. Defer browser automation to backend integration and preserve the existing Playwright files.
- Verify buttons, forms, navigation, and interactions.
- Check browser console errors.
- Run build, lint, and available tests.
- Fix errors introduced by the changes.
- Never claim functionality works without verification.

## Project Restrictions
- Do not implement or modify permissions or RBAC
  unless explicitly requested.
- Do not introduce unrequested features.
- Preserve existing working functionality.

## Completion
- Review all changes before finishing.
- Report modified files.
- Report test results.
- Report any remaining issues honestly.
## Frontend Architecture

- Organize substantial features around models, views, controllers, and services. Keep models independent of React rendering and controllers. Models own domain rules, schemas, selectors, and reducers.
- In substantial features, put routed views in `views/pages/` and feature-specific UI in `views/components/`. Keep small features flat when nesting would add no useful distinction.
- Keep views declarative. Controllers coordinate application workflows, model updates, navigation, and calls to services. Services own infrastructure and interactions with external systems.
- Prefer focused hooks and plain functions. Introduce structure when it clarifies ownership. Put route builders under routes, shared identity and URL validation under utils, and source-policy rules in the sources model. Views should consume controller data when the controller already reads the relevant store state.
- Use PascalCase for JSX components and their filenames, camelCase for JavaScript functions and domain modules, a use prefix for hooks, and lowercase directory names. Use .jsx for JSX and .js for plain JavaScript.
- Keep canonical session data in Redux and unsaved drafts local. Keep credentials out of Redux, logs, and storage.
- Use shared UI and existing Tailwind tokens. Localize display text and validation feedback in English and Arabic. Resolve dynamic labels in the namespace that owns them. Give unexpected service failures localized fallback copy. Use logical spacing and preserve user content direction independently of the interface.
- Exercise reducers, validation, services, and user workflows with meaningful assertions. Include unimported production modules in coverage when a coverage provider is available. Verify changed controls through rendered interactions where practical. Document browser-only behavior for later verification.
- Preserve the frontend mock boundaries. Changes to authentication, roles, permissions, backend services, or persistent storage require separate project scope.
