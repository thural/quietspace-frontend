# End-to-End (E2E) Testing Guide

## Philosophy

E2E tests validate the system as a whole — a real browser communicating with a running backend. They catch integration bugs that unit and integration tests miss: broken API contracts, missing environment variables, authentication token handling, and cross-service data flow.

Only a small number of critical user journeys should be E2E tested. Favor depth over breadth.

### Arrange-Act-Assert

Same three-phase structure, but arrange often involves seeding test data via the backend API beforehand.

```typescript
test('user can create a post', async ({ page, request }) => {
    // Arrange — seed user and login via API
    await request.post('/api/v1/auth/register', { data: { ... } });
    await page.goto('/login');
    await page.fill('[name="email"]', 'user@test.com');
    await page.fill('[name="password"]', 'Password1');
    await page.click('[data-testid="login-btn"]');

    // Act — create a post through the UI
    await page.click('[data-testid="create-post"]');
    await page.fill('[data-testid="post-content"]', 'Hello E2E');
    await page.click('[data-testid="submit-post"]');

    // Assert — post appears in the feed
    await expect(page.locator('[data-testid="post"]')).toContainText('Hello E2E');
});
```

### Test naming

```typescript
test('user can sign up, activate account, and log in', async ...);
test('user sees validation error on empty login form', async ...);
test('post persists after page reload', async ...);
```

---

## What to Test

### Authentication

| Scenario | What it validates |
|---|---|
| Signup → activation → login → feed | Full auth lifecycle |
| Login with wrong password | Error message shown, no redirect |
| Access protected route while logged out | Redirect to login |
| Token expiry → silent refresh | Seamless continuation |
| Logout | Redirect to login, feed inaccessible |

### Core features

| Scenario | What it validates |
|---|---|
| Create a text post | Post appears in feed with correct content |
| Create a post with an image | Image renders in feed |
| React to a post (like/unlike) | Reaction count updates, toggle works |
| Comment on a post | Comment appears below the post |
| Delete a post | Post removed from feed |
| Search for a user | User profile found and displayed |
| Infinite scroll | Next page loads when scrolling to bottom |
| Theme toggle | Dark/light mode persists on reload |

### Chat

| Scenario | What it validates |
|---|---|
| Open conversation | Message history loads |
| Send a message | Message appears in chat |
| Real-time message delivery | Message appears on recipient's screen without refresh |
| Unread badge | Notification count updates after reading |

### Profile & settings

| Scenario | What it validates |
|---|---|
| View own profile | User data, posts, and stats render |
| Edit profile | Changes persist after save |
| View another user's profile | Correct user data shown |

---

## Tooling

### Recommended: Playwright

Playwright is the preferred tool for this project.

- Cross-browser: Chromium, Firefox, WebKit
- Auto-waiting: built-in retry assertions reduce flakiness
- Codegen: `npx playwright codegen` records user flows
- Trace viewer: inspect failed test steps in detail
- Network mocking: intercept and stub API calls if needed

### Alternative: Cypress

Cypress is acceptable but has limitations (no real multi-tab testing, no Firefox/WebKit in free tier).

---

## Patterns

### 1. One flow, one test

Each test covers exactly one user journey. Avoid testing multiple independent features in a single test.

```typescript
// ✓ Good
test('user can sign up, activate, and log in', async ({ page }) => {
    await page.goto('/signup');
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="password"]', 'Password1');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/activate');
    // ... complete activation, then login
    await expect(page).toHaveURL('/feed');
});

test('user sees error on wrong password', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="password"]', 'wrong');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
});
```

### 2. Use data-testid selectors

Prefer `data-testid` over fragile CSS class or text-based selectors.

```tsx
// In component
<button data-testid="submit-login">Log in</button>

// In test
await page.click('[data-testid="submit-login"]');
```

### 3. Seed data via API, not the UI

Set up test state by calling the backend API directly in `beforeEach`, then test interactions on top.

```typescript
test.beforeEach(async ({ request }) => {
    await request.post('/api/v1/auth/register', {
        data: { email: 'test@example.com', password: 'Password1' },
    });
});
```

### 4. Assert on the DOM, not the network

Check what the user sees, not what the network returned.

```typescript
// ✓ Good
await expect(page.locator('[data-testid="post-content"]')).toHaveText('Hello world');

// ✗ Fragile
await expect(page.locator('div > div > p:nth-child(2)')).toHaveText('Hello world');
```

### 5. Isolate tests from shared state

Each test creates its own data and cleans up after itself.

```typescript
test.afterEach(async ({ request }) => {
    await request.delete(`/api/v1/users/${testUserId}`);
});
```

---

## Anti-Patterns

### 1. Flaky selectors

Using text content, CSS classes, or deeply nested selectors that break on minor UI changes.

```typescript
// ✗ Anti-pattern
await page.click('.MuiButton-root > span'); // Fragile class name

// ✓ Good
await page.click('[data-testid="submit-btn"]'); // Stable
```

### 2. Hardcoded waits

Sleeping for a fixed time instead of waiting for elements.

```typescript
// ✗ Anti-pattern
await page.waitForTimeout(3000);
await expect(page.locator('.post')).toBeVisible();

// ✓ Good
await expect(page.locator('[data-testid="post"]')).toBeVisible({ timeout: 10000 });
```

### 3. Testing everything E2E

Writing E2E tests for every component, including simple presentational ones. E2E tests are slow and expensive — use them only for critical user journeys.

**Fix:** Reserve E2E for auth, core CRUD flows, chat, and navigation. Test individual components with unit or integration tests.

### 4. Shared user accounts

Multiple tests logging in with the same credentials cause race conditions and flaky failures.

**Fix:** Generate unique credentials per test (`test-${uuid()}@example.com`).

### 6. Only testing happy paths

**Problem:** E2E tests cover only the sunny-day scenario and miss validation errors, empty lists, or permission-denied states.

**Fix:** For every core flow, write at least one negative test (wrong credentials, empty results, unauthorized action).

```typescript
test('shows validation error on empty email', async ({ page }) => {
    await page.goto('/login');
    await page.click('[data-testid="login-btn"]');
    await expect(page.locator('[data-testid="email-error"]')).toBeVisible();
});

test('shows empty feed message when no posts exist', async ({ page }) => {
    await page.goto('/feed');
    await expect(page.locator('[data-testid="empty-feed"]')).toBeVisible();
});
```

### 5. Ignoring test isolation

Tests that depend on state created by a previous test fail when run in a different order.

**Fix:** Each test sets up and tears down its own data. Use `test.describe.serial` only when absolutely necessary.

---

## Project Structure

```
e2e/
├── playwright.config.ts       # Browser, baseURL, reporter config
├── fixtures/
│   └── auth.ts                # Reusable login/signup helpers
├── tests/
│   ├── auth/
│   │   ├── login.spec.ts
│   │   ├── signup.spec.ts
│   │   └── logout.spec.ts
│   ├── feed/
│   │   ├── create-post.spec.ts
│   │   ├── delete-post.spec.ts
│   │   └── infinite-scroll.spec.ts
│   ├── chat/
│   │   ├── send-message.spec.ts
│   │   └── real-time.spec.ts
│   └── profile/
│       ├── view-profile.spec.ts
│       └── edit-profile.spec.ts
└── utils/
    └── test-data.ts           # Factories for users, posts, etc.
```

---

## Running E2E Tests

### Prerequisites

- Backend service running (Docker Compose or local)
- Test database with seed data (or API-based data setup)

### Playwright commands

```bash
# Install browsers (first time only)
npx playwright install

# Run all E2E tests
npx playwright test

# Run with UI mode (interactive)
npx playwright test --ui

# Run a single test file
npx playwright test e2e/tests/auth/login.spec.ts

# Run with trace on failure
npx playwright test --trace on
```

### CI integration

Add a job to `ci.yml` that spins up the backend, runs Playwright, and uploads the report:

```yaml
e2e:
  timeout-minutes: 30
  runs-on: ubuntu-latest
  services:
    backend:
      image: thural/quietspace:backend-latest
      ports:
        - 8080:8080
  steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
      with:
        node-version: 20
        cache: npm
    - run: npm ci
    - run: npx playwright install --with-deps
    - run: npx playwright test
    - uses: actions/upload-artifact@v4
      if: failure()
      with:
        name: playwright-report
        path: playwright-report/
```

---

---

## Handling Flaky Tests

### Built-in retries (Playwright)

Configure retries in `playwright.config.ts` to re-run failed tests automatically:

```typescript
export default defineConfig({
    retries: 2,          // 2 retries per failed test in CI
    // or per-project:
    projects: [
        { name: 'chromium', retries: 1 },
        { name: 'firefox',  retries: 2 },
    ],
});
```

### Selective retry per test

Override retries for known-flaky tests:

```typescript
test('real-time message delivery', async ({ page }) => {
    test.info().annotations.push({ type: 'flaky', description: 'depends on socket timing' });
    // ...
});
```

### Debugging failures on CI

```bash
# Re-run with full trace
npx playwright test --trace on

# Re-run with video recording
npx playwright test --video on

# Open the HTML report locally
npx playwright show-report
```

---

## Reporting & Debugging

| Artifact | When it helps |
|---|---|
| **Trace Viewer** (`playwright-report/trace/`) | Step-by-step inspect DOM snapshots, network logs, and console output at the point of failure |
| **Screenshots** (`test-results/`) | Visually confirm the page state when the assertion failed |
| **Videos** (`test-results/`) | Watch the full test run to spot timing issues or flickering elements |
| **HTML Report** (`playwright-report/index.html`) | Aggregate view of all test results with filters by browser, status, and duration |

Enable in config:

```typescript
export default defineConfig({
    trace: 'on-first-retry',       // Capture trace on first retry
    screenshot: 'only-on-failure', // Save screenshot when test fails
    video: 'retain-on-failure',    // Record video, keep only on failure
});
```

---

## Quick Checklist

| Rule | Applies |
|---|---|---|
| Arrange-Act-Assert structure | ✓ |
| One user journey per test | ✓ |
| Include negative (error/validation) tests | ✓ |
| Unique test data per run | ✓ |
| `data-testid` selectors | ✓ |
| Assert on DOM, not network | ✓ |
| Auto-waiting, no `sleep()` | ✓ |
| Retry flaky tests (Playwright config) | ✓ |
| Traces / screenshots on failure | ✓ |
| Tear down test data | ✓ |
| CI job with retries | ✓ |
