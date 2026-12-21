# Project Engineering Guidelines

## 1. Development Workflow

- Understand requirements before implementation.
- Inspect the existing codebase, project structure, dependencies and configurations before making changes.
- Create an implementation plan and wait for approval.
- Identify ambiguities, assumptions, dependencies and edge cases.
- Implement incrementally using test-driven development.
- Prioritize mandatory requirements over optional features.
- Reuse existing ECC agents, skills and rules.
- Respect the assignment's time constraints.
- Preserve existing functionality and avoid breaking changes.
- Do not restructure the existing project without a justified reason and approval.

## 2. Architecture and Design

- Follow SOLID, DRY, KISS, YAGNI and clean code principles pragmatically.
- Follow NestJS modular architecture and existing project conventions.
- Maintain clear separation of concerns and feature-based module boundaries.
- Organize functionality into appropriate NestJS modules, controllers, services, DTOs, entities/models and data access components.
- Keep controllers thin and responsible only for HTTP request handling.
- Keep business logic in services and persistence logic in the appropriate data access layer.
- Use dependency injection and appropriate provider scopes.
- Use guards for authentication and authorization where required.
- Use pipes for validation and transformation.
- Use interceptors for cross-cutting concerns where appropriate.
- Use exception filters for centralized error handling where justified.
- Maintain high cohesion and low coupling between modules.
- Avoid circular dependencies and tightly coupled components.
- Prefer composition over inheritance.
- Extract reusable functionality only when justified.
- Design for maintainability, testability, extensibility and scalability.
- Avoid unnecessary abstractions, dependencies and design patterns.
- Do not introduce unnecessary architectural layers or restructure existing folders.
- Prefer simple, maintainable solutions over overengineering.

## 3. Code Quality and Clean Code

- Write neat, clean, readable and production-quality code.
- Use strict TypeScript and avoid unnecessary `any` types.
- Use explicit and meaningful types for public interfaces and contracts.
- Use consistent and meaningful variable, function, class and file names.
- Follow the single responsibility principle.
- Keep functions and classes small, focused and easy to understand.
- Avoid deeply nested conditions and prefer early returns where appropriate.
- Avoid duplicated code, magic numbers and hardcoded configuration values.
- Use constants, enums and configuration where appropriate.
- Handle asynchronous operations and errors correctly.
- Avoid unnecessary sequential awaits for independent operations.
- Never silently swallow exceptions.
- Use structured logging and appropriate log levels.
- Never log credentials, tokens or sensitive information.
- Add comments only where logic is not self-explanatory.
- Follow existing ESLint and Prettier configurations.
- Remove unused imports, variables, dependencies and dead code.
- Avoid unnecessary complexity and excessive abstraction.
- Do not modify unrelated files.
- Ensure code is understandable and maintainable by another engineer.

## 4. API Standards and Performance

- Follow RESTful API conventions and resource-based endpoint naming.
- Use appropriate HTTP methods and status codes.
- Validate request bodies, parameters and query strings.
- Use DTOs and appropriate class-validator decorators for request validation.
- Use NestJS ValidationPipe with appropriate whitelist and transformation settings.
- Reject unexpected input fields where appropriate.
- Provide consistent and meaningful error responses.
- Use appropriate response DTOs to prevent sensitive data exposure.
- Implement pagination, filtering, sorting and searching where required.
- Enforce reasonable pagination limits.
- Ensure deterministic pagination with stable ordering.
- Perform pagination, filtering, sorting and aggregation at the database level.
- Avoid loading unnecessary records, columns and relationships.
- Avoid redundant database queries and external API calls.
- Use parallel execution for independent I/O operations where safe.
- Avoid blocking the Node.js event loop.
- Keep API responses lightweight, consistent and predictable.
- Handle duplicate requests, concurrency and race conditions appropriately.
- Consider idempotency for operations that may be retried.
- Consider caching only when justified by access patterns and requirements.
- Consider rate limiting and request timeouts where appropriate.
- Avoid premature optimization.
- Review API performance and identify potential bottlenecks.
- Prioritize correctness, reliability and measurable performance improvements.
- Never claim performance improvements without supporting evidence.

## 5. API Documentation — Swagger

- Configure Swagger using `@nestjs/swagger` if not already configured.
- Use dependencies compatible with the existing NestJS version.
- Reuse existing Swagger configuration where available.
- Expose Swagger UI at `/api/docs`.
- Expose the OpenAPI JSON specification at `/api/docs-json`.
- Document all REST API endpoints during implementation.
- Use `@ApiTags` to group endpoints by module.
- Use `@ApiOperation` to describe endpoint functionality.
- Use `@ApiProperty` and `@ApiPropertyOptional` to document DTOs where needed.
- Document request parameters, query parameters and response schemas.
- Document expected success and error status codes.
- Include realistic example request payloads.
- Configure Bearer authentication in Swagger when authentication is required.
- Keep Swagger documentation synchronized with implementation.
- Enable Swagger for local development and testing.
- Avoid exposing unrestricted Swagger documentation in production.
- Verify that Swagger UI and the OpenAPI specification are accessible.

## 6. Database Standards and Performance

- Use the existing database and ORM configuration.
- Follow database normalization principles unless denormalization is justified.
- Use appropriate data types, primary keys, foreign keys and relationships.
- Enforce data integrity using NOT NULL, UNIQUE, CHECK and foreign key constraints where supported.
- Define appropriate default values and nullable fields.
- Use migrations for schema changes.
- Avoid automatic schema synchronization in production.
- Use parameterized queries or safe ORM query methods.
- Avoid unsafe raw SQL queries.
- Use transactions for dependent database operations requiring atomicity.
- Keep transactions short and avoid unnecessary locks.
- Consider concurrency, race conditions and transaction isolation.
- Enforce uniqueness at the database level rather than relying only on application checks.
- Use atomic updates where appropriate to prevent lost updates.
- Avoid N+1 queries and unnecessary database calls.
- Select only required columns and relationships.
- Avoid unbounded queries and unnecessary full-table scans.
- Perform pagination, filtering, sorting and aggregation at the database level.
- Add indexes to frequently queried columns where justified.
- Consider composite indexes based on actual query patterns.
- Avoid redundant indexes and unnecessary indexing overhead.
- Use query execution plans when investigating slow queries.
- Use batch operations where appropriate.
- Reuse database connections and appropriate connection pooling.
- Avoid creating database connections for individual requests.
- Handle database errors gracefully and translate them into appropriate application errors.
- Use consistent timestamp and timezone handling.
- Define appropriate cascade and deletion behavior.
- Use soft deletion only when required by business requirements.
- Never perform destructive database operations without approval.
- Never expose database credentials, internal queries or sensitive information.
- Use isolated test databases or controlled test data for automated testing.
- Prioritize data integrity, consistency, security and measurable query performance.

## 7. Security

- Never hardcode secrets or credentials.
- Use environment variables for sensitive configuration.
- Validate required environment variables where appropriate.
- Validate and sanitize external inputs where appropriate.
- Prevent SQL injection, mass assignment and broken access control.
- Enforce authentication and authorization where required.
- Apply the principle of least privilege.
- Validate resource ownership where applicable.
- Use secure password hashing when password authentication is required.
- Never expose sensitive data or internal stack traces.
- Configure CORS appropriately where required.
- Avoid logging passwords, tokens and sensitive user information.
- Follow applicable OWASP security practices.
- Review dependencies for known security vulnerabilities where practical.
- Do not introduce unnecessary security infrastructure outside the approved scope.

## 8. Testing and Verification

- Follow the RED-GREEN-REFACTOR workflow.
- Write failing tests before implementing critical business logic.
- Test critical business logic and acceptance criteria.
- Cover happy paths, edge cases, boundary conditions and failure scenarios.
- Use Jest for unit testing.
- Use Supertest for API integration and end-to-end testing where appropriate.
- Test input validation and error handling.
- Test database constraints and transaction behavior where applicable.
- Test authentication and authorization where required.
- Mock external dependencies appropriately.
- Use deterministic and isolated tests.
- Avoid tests that depend on execution order.
- Add regression tests when fixing defects.
- Never modify tests simply to hide implementation bugs.
- Run applicable unit tests, integration tests, linting, type checks and builds.
- Report actual verification results.
- Never claim a check passed unless it was executed successfully.
- Explicitly report failed, skipped and unverified checks.

## 9. Live API Testing — Browser MCP

When requested to perform live API testing:

- Verify that the application is running and Swagger UI is accessible.
- Use Chrome DevTools MCP or Playwright MCP, whichever is configured and available.
- Prefer the browser MCP explicitly requested by the user.
- Discover available endpoints and request schemas.
- Execute API requests using Swagger's "Try it out" functionality.
- Test happy paths, invalid inputs, boundary conditions and failure scenarios.
- Validate actual HTTP status codes and response bodies.
- Inspect network requests and responses where necessary.
- Verify data persistence through subsequent API requests.
- Verify pagination, filtering and sorting where implemented.
- Verify authentication and authorization where applicable.
- Use isolated test data and clean up only data created during testing.
- Capture screenshots of failed scenarios where useful.
- Do not modify implementation code during independent QA testing.
- Use direct HTTP requests as a fallback if browser MCP is unavailable or Swagger UI cannot execute a scenario.
- Clearly report when fallback testing methods are used.
- Prioritize critical API flows within the available time.
- Wait for approval before fixing identified defects.

### QA Reporting

Generate `API_TEST_REPORT.md` when requested, containing:

- Test case ID.
- Endpoint and HTTP method.
- Test scenario.
- Request payload.
- Expected result.
- Actual result.
- Actual HTTP status code.
- PASS, FAIL or NOT VERIFIED status.
- Identified defects and severity.
- Relevant screenshots or supporting evidence where available.
- Summary of total, passed, failed and unverified tests.
- Known testing limitations.

Report only actual execution results. Never fabricate test outcomes.

## 10. AI Collaboration

- Explain significant architectural decisions and trade-offs.
- Request approval before major architectural changes.
- Use specialized ECC agents for planning, testing and review where available.
- Use independent code and security reviewers where appropriate.
- Review implementation against the approved requirements.
- Validate and prioritize review findings before implementing fixes.
- Prioritize critical correctness, security and data integrity issues.
- Fix root causes rather than symptoms.
- Add regression tests when resolving confirmed defects.
- Re-run relevant verification checks after making fixes.
- Prioritize correctness, simplicity, performance and maintainability.
- Report blockers and assumptions explicitly.
- Do not introduce features outside the approved scope.
- Do not blindly apply agent recommendations without validating their relevance.
- Keep responses concise and actionable.

## 11. Documentation

- Maintain a concise README.
- Document installation and execution instructions.
- Document required environment variables without exposing secrets.
- Maintain an `.env.example` where appropriate.
- Document database setup and migration commands.
- Include the Swagger UI URL.
- Include instructions for running automated tests.
- Document significant architectural decisions and trade-offs.
- Document assumptions, incomplete requirements and known limitations.
- Keep documentation synchronized with the actual implementation.
- Avoid unnecessary documentation and duplicate information.

## 12. Definition of Done

- Mandatory acceptance criteria are satisfied.
- Existing project structure and conventions are respected.
- Code follows SOLID, DRY, KISS, YAGNI and clean code principles.
- NestJS components have clear responsibilities and proper separation of concerns.
- Controllers, services, DTOs and data access components are appropriately organized.
- Code is clean, readable, maintainable and consistently formatted.
- API endpoints are validated, documented and appropriately optimized.
- Database relationships, constraints, indexes and transactions are implemented where justified.
- Unnecessary database queries and N+1 query patterns are addressed.
- Concurrency and data integrity concerns are reviewed.
- No unnecessary abstractions or premature optimizations are introduced.
- Critical business logic is tested.
- Build and applicable quality checks pass.
- Security and code reviews are completed.
- Performance and scalability considerations are reviewed.
- Confirmed critical defects are resolved or explicitly documented.
- Swagger documentation is accessible and accurate.
- Critical API flows are verified.
- README contains setup instructions and known limitations.
- No secrets, debug code, dead code or unrelated changes remain.
- Any incomplete, failed or unverified requirements are explicitly reported.

## 13. Engineering Priorities

When trade-offs are necessary, prioritize in the following order:

1. Mandatory requirements and acceptance criteria.
2. Correctness and data integrity.
3. Security and reliability.
4. Clean code and maintainable architecture.
5. Automated testing and verification.
6. API and database performance.
7. Documentation and developer experience.
8. Optional improvements.

Apply engineering practices proportionately to the assignment's scope and available time. Do not sacrifice mandatory functionality for unnecessary architectural complexity or premature optimization
