# End-to-End (E2E) Testing Guide

## Philosophy

E2E tests validate the system as a whole — a real browser communicating with a running backend. They catch integration bugs that unit and integration tests miss: broken API contracts, missing environment variables, authentication token handling, and cross-service data flow.

Only a small number of critical user journeys should be E2E tested. Favor depth over breadth.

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

## Quick Checklist

| Rule | Applies |
|---|---|
| One user journey per test | ✓ |
| Unique test data per run | ✓ |
| `data-testid` selectors | ✓ |
| Assert on DOM, not network | ✓ |
| Auto-waiting, no `sleep()` | ✓ |
| Tear down test data | ✓ |
| CI job with retries | ✓ |
