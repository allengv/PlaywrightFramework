# Playwright Repository Instructions

## 1. Scope and Ownership

- Keep Playwright test automation code inside `tests/`, page objects inside
  `pages/`, locators inside `locators/`, shared utilities inside `Utils/`,
  test data inside `TestData/`, enums inside `Enums/`, types inside `Types/`,
  API operations inside `APIUtils/`, and reporting code inside `reporters/`.
- Do not declare a `type`, `interface`, or `enum` outside `Types/` or `Enums/`.
  Type-only declarations belong in `Types/`; runtime enum declarations belong
  in `Enums/`.
- Do not define shared test data, expected values, validation scenarios, or
  reusable data objects directly in a test, page object, utility, service,
  reporter, or locator class. Put them in `TestData/` and import them.
- Make only changes that are related to the requested feature or bug.
- Do not modify unrelated files, generated reports, dependencies, or Git history.

## 2. Page Objects

- Page objects must contain business-level page methods only.
- A page method may perform actions on the screen or return a Playwright locator.
  It must not decide whether a test passed or failed.
- Page objects must not contain selector strings. Resolve selectors only from
  matching classes in `locators/`.
- Use the shared `BasePage.getLocator(selector)` method when a page method,
  fixture, or test needs to resolve a string selector from a locator class.
- Use the `@step` decorator for meaningful asynchronous page actions so the
  Playwright report describes the business flow.
- Locator getters may return locators directly. Do not add assertions to a page
  object.

## 3. Locators

- Define every Playwright selector in a static class under `locators/`.
- Name the file and class after the corresponding page.
- Use static constants for fixed selectors and static methods for dynamic
  selectors.
- Do not import or reference a page object from a locator class.
- Reuse an existing locator class member before creating a similar selector.

## 4. Tests

- Each test must contain explicit assertions. The test or its fixture may verify
  the expected result, but a page object must not.
- Keep test setup, test data, and test flow readable and independent.
- Tests must not contain hard-coded selector strings. Use page methods or
  locators from `locators/`.
- Tests must not contain hard-coded waits or `waitForTimeout(...)`.
- Tests must not contain `test.only`, `page.only`, or focused execution markers.
- Tests must not contain real credentials, tokens, API keys, private keys,
  passwords, or real personal mailboxes.

## 5. Test Data and Types

- Shared test data belongs in `TestData/`.
- Shared types and interfaces belong in `Types/`.
- Shared enums belong in `Enums/`.
- Runtime classes and utilities must not contain private or inline declarations
  of shared types or enums. Import them from `Types/` or `Enums/`.
- Inline test-data constants and arrays are prohibited when they represent
  reusable expected values or shared scenarios. Put them in `TestData/`.
- Repeated data values used by more than one test belong in shared test data,
  types, enums, constants, fixtures, or environment configuration.
- Test-specific values may remain in a test only when they are unique to that
  test and no existing shared type or data owner applies.
- Do not hard-code URLs, environment names, IDs, credentials, mailbox addresses,
  or timeout values in tests when the existing framework or environment
  configuration owns those values.

## 6. Configuration and Secrets

- Secrets and environment-specific values must come from `.env` or CI
  environment variables and pipeline secrets.
- `.env`, `.env.*`, credentials files, authentication state, reports, and
  generated test output must not be committed.
- Keep `.env.example` with placeholder values only. Never place a real app
  password, access token, API key, or personal mailbox in source code or a
  committed example.
- Use `process.env` only at configuration or service boundaries.
- Do not log secrets, credentials, tokens, authentication responses, or private
  request and response bodies.

## 7. Utilities and API Operations

- Reusable framework helpers belong in `Utils/`; service and API operations
  belong in `APIUtils/`.
- A utility or service method must have one clear responsibility.
- Do not add wrappers or adapters that provide no behavior beyond an existing
  Playwright or framework API.
- A new or changed API operation must be described in the relevant README,
  including purpose, inputs, and side effects.
- Reuse an existing utility or API helper before creating a similar one.

## 8. DRY and Single Responsibility

- Apply DRY only to meaningful repetition. Do not extract a wrapper that is
  shorter only because it hides unrelated work.
- Each class, function, page method, fixture, reporter, and service method should
  perform one clearly named responsibility.
- Do not mix unrelated concerns such as page interaction, assertion decisions,
  email delivery, environment loading, and test reporting in one method.
- Prefer small composable functions and existing abstractions before adding a
  new layer.

## 9. Naming and Readability

- Use descriptive names for tests, methods, classes, files, variables, locator
  constants, environment settings, and data types.
- Avoid vague names such as `data`, `temp`, `helper`, or `process`.
- Comments should explain why a non-obvious decision exists, not restate code.
- Step names should describe the business action and must not include passwords,
  tokens, secrets, or personal information.

## 10. Cleanup

- Remove unused imports, unused variables, duplicate declarations, unreachable
  code, and debugging statements before review.
- Remove commented-out code unless it documents a non-obvious, active
  compatibility requirement.
- Do not leave `TODO`, `FIXME`, or placeholder implementations unless they use
  an approved repository issue marker and contain a linked issue or task.
- Do not add unrelated formatting, generated output, or dependency changes.

## 11. Assertions and Waiting

- Assertions belong in tests or explicitly test-specific assertion helpers.
- Prefer Playwright auto-waiting and web-first assertions.
- Use explicit assertions or Playwright timeouts only for a real, documented
  synchronization need.
- Do not introduce arbitrary sleeps or fixed delays as a default synchronization
  strategy.

## 12. API Documentation

- A README or existing API documentation file must describe a newly added or
  changed API operation.
- Document purpose, endpoint or service, required inputs, result, and important
  failure or side-effect behavior.
- Update directly related documentation when code behavior or configuration
  changes.

## 13. Reporting

- The HTML email report is optional and must be controlled by
  `EMAIL_REPORT_ENABLED`.
- Report environment, suite, selected browser projects, test outcomes, failure
  reasons, and duration using Playwright reporter data.
- Email delivery failure must not change the underlying Playwright test result.
- Do not include credentials or secrets in email subjects, HTML, logs, or
  attachments.

## 14. Review Rules

- Review only actionable findings with an exact section quote and source line.
- Do not report formatting preferences, personal style preferences, or
  speculative defects.
- Report High, Medium, and Low priorities in separate findings:
  - High: security exposure or a serious correctness risk.
  - Medium: material behavior, maintainability, or test reliability problem.
  - Low: smaller actionable quality issue.
- Read each changed file completely. When a caller names paths, review only
  those paths.
- Review unstaged, staged, untracked changes, and commits ahead of
  `origin/HEAD`.
