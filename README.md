# test-automation-project

[![E2E tests](https://github.com/mlodykanonier/test-automation-project/actions/workflows/e2e.yaml/badge.svg)](https://github.com/mlodykanonier/test-automation-project/actions/workflows/e2e.yaml)

A GUI test automation framework for web applications, written in TypeScript with Playwright.
The project is developed as part of an engineering thesis (Vistula University of Finance and Business, Computer Science)
and is used to test **NutriLog**, a food diary web application.

## Scope

- 44 end-to-end tests in 5 spec files, mapped to test cases TC-01 to TC-16.
- Covered areas: registration, login and logout, the food diary (product search, adding, editing and deleting entries,
  day navigation, daily summary), custom products, and the user profile.
- Architecture based on the Page Object Model, Arrange-Act-Assert and DRY.
- Parallel execution: 4 workers by default, each using its own test account.
- A single reset of the test environment before the whole run.

## Tech stack

| Element | Technology |
|---|---|
| Language | TypeScript (`strict` mode) |
| Test runner | Playwright Test |
| Configuration | environment variables (`dotenv`) |
| Formatting | Prettier |
| Browser | Chromium (Desktop Chrome) |

## Architecture

```
.
├── components/      # reusable UI components (e.g. meal section, top menu)
├── config/          # reading and validating environment variables
├── fixtures/        # extended `test`: page objects and test accounts
├── pages/           # page objects: locators and actions of each page
├── test-data/       # test data separated from test logic
├── tests/           # test specifications (*.spec.ts)
├── global-setup.ts  # environment reset before the run
└── playwright.config.ts
```

Key design decisions:

- **Page Object Model.** Locators and page operations live in classes under `pages/`. Elements shared by several pages
  are extracted to `components/`.
- **Locators.** Semantic locators (`getByRole`, `getByTestId`) are preferred because they are resilient to DOM changes.
- **Fixtures.** `fixtures/index.ts` exposes page objects as fixtures and provides worker-scoped test accounts.
  The `loggedInTest` fixture supplies a page with an already logged-in user.
- **Test data.** Boundary values, routes and account data are kept in `test-data/`, not in the specs.
- **Isolation and parallelism.** Worker *k* uses the account `tester-k@nutrilog.test`. The last account in the pool is
  read-only. Parallel tests therefore do not affect each other.
- **Deterministic environment.** Before the run, `global-setup.ts` calls the application's reset endpoint,
  which restores the seed data and the pool of test accounts.
- **No secrets in code.** The application URL, the reset token and the test account password come only from
  environment variables. A missing variable fails the run with a clear error message.

## Requirements

- Node.js 22 or newer (CI uses the current LTS version).
- A running NutriLog instance with the test reset endpoint enabled
  (`POST /api/v1/test/reset`, available when `ENABLE_TEST_RESET=true` is set on the application side).
- Test accounts `tester-1@nutrilog.test`, `tester-2@nutrilog.test`, and so on, sharing one password. The reset endpoint
  creates the pool based on the number of workers (workers + 1).

The user interface of the tested application is in Polish, so some locators use Polish labels.

The application code is not part of this repository. The tests communicate with it only through the user interface
and the reset endpoint mentioned above.

## Installation and configuration

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

Fill in the `.env` file:

| Variable | Description |
|---|---|
| `BASE_URL` | URL of the tested application including the protocol, e.g. `https://nutrilog.example.com` |
| `RESET_TOKEN` | secret sent in the `X-Reset-Token` header when resetting the environment (min. 16 characters) |
| `TESTER_PASSWORD` | shared password of the test accounts |

The `.env` file is excluded from the repository by `.gitignore`.

## Running tests

```bash
npm test              # all tests (4 workers)
npm run test:ui       # Playwright UI mode
npm run report        # open the last HTML report
npm run typecheck     # type check without emitting files
```

Examples of narrower runs:

```bash
npx playwright test tests/login.spec.ts          # a single file
npx playwright test -g "TC-08"                   # a test by its identifier
npx playwright test --workers=1                  # without parallelism
npx playwright test --headed                     # with a visible browser
```

The environment reset asks the application for a pool of accounts equal to the number of workers plus one, and the
fixtures select accounts based on the same value. Changing the number of workers therefore does not require
adjusting the number of accounts manually.

## Reporting

- An HTML report is generated after every run (`playwright-report/`).
- A trace is recorded for failed tests and can be opened in Trace Viewer
  (`npx playwright show-trace <file.zip>`).
- When the `CI` environment variable is set, a JUnit XML report (`results/junit.xml`) is also produced
  and leaving `test.only` in the code fails the run.
- Failed tests are not retried (`retries: 0`), also in CI. A retry would see data created by the first attempt
  and could hide flaky tests.

## Continuous integration

The workflow `.github/workflows/e2e.yaml` (GitHub Actions) runs the tests against the deployed application.

- **Triggers:** push and pull request to `master`, and manual start (`workflow_dispatch`).
- **Steps:** checkout, Node.js (LTS, npm cache), `npm ci`, `npm run typecheck`, installation of Chromium,
  `npm test`.
- **Configuration:** the repository variable `BASE_URL` and the repository secrets `RESET_TOKEN` and
  `TESTER_PASSWORD` (Settings → Secrets and variables → Actions). There is no `.env` file in CI.
- **Concurrency:** runs are queued (group `e2e-railway`, without cancelling a running one), because the reset at the
  start of a run clears the data of the shared application instance.
- **Artifacts:** the HTML report is uploaded after every run, traces (`test-results/`) only when the run fails.
  Both are kept for 7 days. Traces may contain values typed into forms, including the test account password.
- **Limitations:** runs started from forks do not receive the secrets. Running the tests locally against the same
  instance while a CI run is in progress resets its data and can make the run fail.

## Conventions

- Every test title contains a test case identifier (e.g. `TC-09.3`), which links the test to the test case catalogue.
- Tests follow the Arrange-Act-Assert structure.
- Code formatting: Prettier (single quotes).

## Version history

| Tag | Scope |
|---|---|
| `v0.1-first-version` | first complete version of the tests with page objects, without fixtures |
| `v0.2-refactored` | refactoring: fixtures, components, parametrized tests, shortcuts in page objects |
| `v0.3-parallel` | separate test account for each worker, 4 workers by default |
| `v0.4-ci` | GitHub Actions workflow, no test retries, CI documentation |

## Author

Konrad Matyjasek
