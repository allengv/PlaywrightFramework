# PlaywrightExercises

This project contains Playwright UI and API automation tests for the
Demo Web Shop application.

## Requirements

- Node.js 20 or newer
- npm
- Git
- An internet connection for the demo website and browser download
- Windows or Linux

## First-time setup

Clone the repository and open the project folder:

```bash
git clone <your-repository-url>
cd PlaywrightExercises
```

Install the npm packages:

```bash
npm ci
```

Install the Chromium browser used by this project:

```bash
npm run install:browsers
```

Create the local environment file:

```bash
cp .env.example .env
```

PowerShell users can use:

```powershell
Copy-Item .env.example .env
```

Do not commit or push `.env`. It is ignored by Git because it can contain
credentials. Commit only `.env.example`, which contains placeholder values.
For team or CI environments, set the same names as GitHub Actions secrets or
environment variables instead of sharing a real `.env` file.

## Environment settings

The `.env.example` file contains these settings:

```env
EMAIL_REPORT_ENABLED=false
EMAIL_REPORT_SUITE=Selected tests
EMAIL_REPORT_ENVIRONMENT=Not specified
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-app-password
EMAIL_REPORT_TO=recipient@example.com
```

- `EMAIL_REPORT_ENABLED=false` disables email.
- Set it to `true` only when Gmail reporting is needed.
- `GMAIL_USER` is the sending Gmail address.
- `GMAIL_APP_PASSWORD` must be a Gmail app password, not the normal account
  password.
- `EMAIL_REPORT_TO` accepts one or more comma-separated recipient addresses.
- `EMAIL_REPORT_SUITE` and `EMAIL_REPORT_ENVIRONMENT` are report labels.

Never put a real app password or personal credential in `.env.example`,
`package.json`, source code, or Git commits.

## Run the tests

Run the complete configured test suite:

```bash
npm test
```

Run only the Chromium project:

```bash
npm run test:chromium
```

Run in headed mode:

```bash
npm run test:headed
```

Open Playwright's interactive UI:

```bash
npm run test:ui
```

List tests without executing them:

```bash
npm run test:list
```

Run one test file:

```bash
npx playwright test tests/register.spec.ts
```

Run tests whose titles match a pattern:

```bash
npx playwright test --grep "registration"
```

## View the HTML report

After a run, open the Playwright HTML report:

```bash
npm run show-report
```

Generated reports and test output are stored in `playwright-report/` and
`test-results/`. Both folders are ignored by Git.

## Email report

Email reporting is disabled by default.

1. Copy `.env.example` to `.env`.
2. Add the sender address, Gmail app password, and recipient addresses.
3. Set `EMAIL_REPORT_ENABLED=true`.
4. Run the suite with `npm test`.

Delivery failures are printed in the console and do not change the underlying
Playwright test result.

## Project structure

- `tests/` - Playwright test specifications
- `pages/` - page-object business methods
- `locators/` - selector constants and selector helper methods
- `TestData/` - shared test data
- `Types/` - TypeScript types and interfaces
- `Enums/` - runtime enum values
- `Utils/` - reusable framework utilities
- `APIUtils/` - API and service operations
- `reporters/` - custom Playwright reporters
- `.github/agents/` - repository custom agent instructions
- `instructions.md` - project review rules

## Common problems

If Chromium is missing, run:

```bash
npm run install:browsers
```

If npm dependencies are missing or out of date, reinstall them:

```bash
npm ci
```

If `.env` values are not loaded, confirm that `.env` exists in the project root
and restart the test command.
