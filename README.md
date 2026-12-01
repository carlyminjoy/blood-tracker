# Engineering Standards

## Objective

Build production-quality, maintainable software that an experienced software engineer can understand, extend, debug and confidently maintain independently.

Prioritise correctness, readability, maintainability, security and testability over implementation speed. Functional completeness alone is not sufficient.

## Architecture

- Follow established architecture and conventions within the repository.
- Maintain clear separation between presentation, business logic, data access, state management and external integrations.
- Organise code by feature or domain where appropriate.
- Give modules and components clearly defined responsibilities.
- Use explicit imports and exports rather than global variables or implicit dependencies.
- Avoid circular dependencies, unnecessary coupling and duplicated business logic.
- Prefer composition over inheritance.
- Keep architecture proportionate to the application's complexity. Do not introduce speculative abstractions or unnecessary design patterns.
- Document significant architectural decisions and their trade-offs.

## Readability and code quality

- Write code for human maintainers, not just for execution.
- Use descriptive variable, function, component and file names.
- Avoid cryptic abbreviations, excessive terseness and multiple statements on one line.
- Use consistent formatting enforced by automated tooling.
- Prefer straightforward control flow over clever or compressed expressions.
- Keep functions focused on one responsibility.
- Review functions exceeding approximately 40 lines and files exceeding approximately 300 lines for opportunities to improve cohesion. These are review thresholds, not arbitrary hard limits.
- Extract complex conditionals into meaningful named functions where this improves readability.
- Avoid magic numbers and unexplained string literals.
- Comments should explain intent, constraints and non-obvious decisions rather than restating the code.
- Remove obsolete code and unused imports rather than leaving abandoned implementations behind.

## Type safety and data contracts

- Prefer TypeScript with strict mode for JavaScript-based applications.
- Avoid `any`, unsafe type assertions and unnecessary suppression of compiler errors.
- Define explicit types for domain entities, API contracts and important state.
- Validate external and untrusted data at system boundaries.
- Model mutually exclusive states using discriminated unions where appropriate.
- Maintain a single authoritative source for shared domain definitions.
- Distinguish missing, invalid, unknown and zero-valued data.

## Frontend development

- Use idiomatic patterns supported by the selected framework.
- Separate rendering from domain logic, persistence and external integrations.
- Build cohesive, reusable components.
- Avoid large HTML strings and manual DOM manipulation when a component-based framework is available.
- Avoid unnecessary global state.
- Explicitly handle loading, empty, success and error states.
- Maintain accessibility, responsive layouts and keyboard support.
- Do not introduce hardcoded styling or duplicate existing design-system components unnecessarily.

## Backend and security

- Separate data access from business logic.
- Enforce authorisation at trusted backend boundaries.
- Never expose secrets, privileged credentials or service-role keys to clients.
- Validate inputs and use appropriate database constraints.
- Use version-controlled database migrations.
- Handle transactions, concurrent operations and retries explicitly where relevant.
- Avoid logging sensitive or personally identifiable information.
- Never silently discard important user data.

## Error handling

- Do not swallow exceptions without a documented reason.
- Handle errors at the appropriate architectural boundary.
- Preserve useful error context without exposing sensitive information.
- Distinguish recoverable errors from unrecoverable failures.
- Ensure asynchronous operations support appropriate cancellation and resource cleanup.

## Testing

- Write tests for new business logic and regressions.
- Prefer deterministic unit tests for domain logic.
- Use integration tests for persistence, API boundaries and external integrations.
- Cover important user journeys with end-to-end tests where appropriate.
- Test failure cases, malformed inputs, boundary conditions and concurrency risks.
- Do not weaken assertions or remove failing tests merely to make builds pass.
- Use synthetic or appropriately de-identified fixtures for sensitive data.

## Development workflow

Before substantial changes:
1. Understand the relevant existing implementation.
2. Identify affected modules, dependencies and architectural boundaries.
3. Define acceptance criteria and an appropriate testing strategy.
4. Identify whether the requested change requires refactoring rather than another workaround.

During implementation:
1. Make focused, cohesive changes.
2. Reuse appropriate existing functionality.
3. Address root causes instead of layering patches over symptoms.
4. Preserve existing behaviour unless explicitly changing it.
5. Avoid unrelated refactoring and unnecessary dependencies.

Before completing work:
1. Review the complete diff.
2. Run formatting, linting, type checking, relevant tests and the production build.
3. Review correctness, readability, security, maintainability and potential regressions.
4. Fix material issues discovered during review.
5. Report which checks actually passed and which could not be executed.

## Prohibited shortcuts

- Do not bypass validation to make a feature work.
- Do not introduce duplicated sources of truth.
- Do not hardcode sample data into production logic.
- Do not suppress errors or compiler warnings without justification.
- Do not claim functionality is verified when it has not been tested.
- Do not modify generated build output instead of the maintainable source.
- Do not accumulate report-specific or feature-specific workarounds in shared business logic.
- Do not deploy changes that fail required quality checks.

## Definition of done

A task is complete only when its acceptance criteria are satisfied, the implementation conforms to repository standards, relevant tests pass, and the code is understandable and maintainable.

In the final summary, report the implemented changes, architectural decisions, validation results, outstanding risks and any assumptions or limitations.
