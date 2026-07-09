# Test Usage Guide

## Overview

Tests are written in **Jest** with **ts-jest** under a **jsdom** environment. They live in the `test/` directory, mirroring the `src/` structure. The test suite is fully isolated — no application server or backend is required.

### Key configuration files

| File | Purpose |
|---|---|
| `jest.config.cjs` | Jest options, module aliases, coverage settings |
| `jest.setup.js` | Global setup (timeout, browser API mocks) |
| `test/__mocks__/constants/apiPath.ts` | Mock for `apiPath` constants (avoids `import.meta.env` issues) |

---

## Running Tests

### All tests (default)

```bash
npm test
```

Output shows each test suite and individual test result with `PASS`/`FAIL` status.

### With coverage report

```bash
npm run test:coverage
```

Generates a summary table in the terminal (per-file line/statement/branch/function coverage) and writes an HTML report to `coverage/lcov-report/index.html`.

### Watch mode (re-run on changes)

```bash
npm run test:watch
```

Useful during development — tests re-run automatically when source or test files change.

### Run a single test file

```bash
npm test -- test/service/hook/auth/useLoginForm.test.ts
```

### Run by pattern match

```bash
npm test -- --testPathPattern=useLogin
```

### Run tests from a specific directory

```bash
npm test -- test/service/hook/
```

### Run with a specific reporter

```bash
npm test -- --verbose                # default (full names)
npm test -- --no-coverage            # skip coverage for speed
```

---

## Viewing Test Results

### Terminal output

By default, Jest outputs a `PASS`/`FAIL` line per test suite, followed by indented test names and their status (`✓` or `✕`). Failures include a diff of expected vs. received values and the relevant stack trace.

### Coverage report (HTML)

1. Run `npm run test:coverage`
2. Open `coverage/lcov-report/index.html` in a browser

Shows interactive drill-down: project → directory → file → line-by-line coverage highlighting.

### Coverage report (terminal)

The `npm run test:coverage` command also prints a compact table to the terminal showing:

```
---------------------------|---------|----------|---------|---------|-------------------
File                       | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
---------------------------|---------|----------|---------|---------|-------------------
```

---

## CI/CD Integration

Tests run automatically in the **BSN Frontend Pipeline** (`.github/workflows/pipleline-frontend..yml`) on pushes to `main` and `prod` branches. The `test` job gates the Docker build — if tests fail, the pipeline stops and no image is built or deployed.

Additionally, the `ci.yml` workflow provides the same `quality`, `test`, `build`, and `docker` jobs, currently configured for manual triggering only (`workflow_dispatch`).

---

## Project Structure

```
test/
├── __mocks__/
│   └── constants/apiPath.ts       # Stubs all API URL constants
├── api/                            # API request layer tests
├── constants/                      # Constants/params tests
├── probe.test.ts                   # Sanity check (Jest works)
├── service/
│   ├── hook/                       # Custom React hook tests
│   │   ├── auth/                   # Login, signup, activation hooks
│   │   ├── chat/                   # Chat socket hooks
│   │   ├── common/                 # Shared utility hooks (useTimer, etc.)
│   │   ├── feed/                   # Feed and post creation hooks
│   │   ├── notification/           # Notification data hooks
│   │   ├── profile/                # User profile hooks
│   │   ├── reaction/               # Reaction feature hooks
│   │   ├── search/                 # Post/user search hooks
│   │   └── shared/                 # Theme, navigation, error boundary hooks
│   ├── service/                    # Generic service-layer tests
│   └── store/                      # Zustand store tests
└── utils/                          # Pure utility function tests
```

---

## Writing Tests

- Tests mirror the source path under `test/` (e.g. `src/services/hook/auth/useLoginForm.ts` → `test/service/hook/auth/useLoginForm.test.ts`)
- Utility modules are mocked at the top of each test file via `jest.mock('@/path/to/module')`
- The `apiPath` module is automatically mock-resolved by `jest.config.cjs` — no manual mock needed
- Browser APIs (`matchMedia`, `alert`) are polyfilled in `jest.setup.js` or per-test
