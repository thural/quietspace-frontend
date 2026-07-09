# Integration Testing Guide

## Philosophy

Integration tests verify that multiple units work together correctly. They bridge the gap between isolated unit tests and full E2E tests — real enough to catch wiring bugs, but fast enough to run on every commit.

A good integration test answers: *"When the user interacts with this component, does the data flow from the UI through the hooks and into the store/API layer as expected?"*

### Arrange-Act-Assert

Same three-phase structure as unit tests, but the arrange step often involves setting up providers and mocking API responses.

```typescript
it('should display posts when API returns data', async () => {
    // Arrange
    mockFetchPosts.mockResolvedValue({ data: [{ id: '1', content: 'Hello' }] });

    // Act
    renderWithProviders(<FeedPage />);

    // Assert
    await waitFor(() => {
        expect(screen.getByText('Hello')).toBeInTheDocument();
    });
});
```

### Test naming

```typescript
it('should display loading spinner while fetching', () => { ... });
it('should show error message when API call fails', () => { ... });
it('should render empty state when no data returned', () => { ... });
```

### Don't test the framework

Do not assert on React internal state, QueryClient cache keys, or Mantine component internals. Assert on what the user sees in the DOM.

```typescript
// ✗ Anti-pattern
const queryClient = new QueryClient();
expect(queryClient.getQueryData(['posts'])).toEqual(...);

// ✓ Good
await waitFor(() => {
    expect(screen.getByText('Welcome')).toBeInTheDocument();
});
```

---

## React Component Testing Belongs Here

Every React component test is inherently an **integration test**, not a unit test. A component is never truly isolated — it integrates multiple concerns into a single piece of UI:

- **JSX structure** — declarative markup and conditional rendering
- **CSS styles** — theme tokens, responsive breakpoints, animation classes
- **Internal hooks** — `useState`, `useEffect`, and custom hooks
- **Browser events** — `onClick`, `onChange`, `onSubmit`, keyboard interactions
- **Data properties** — props from parents, context from providers, state from stores

### What this layer covers for React components

| Focus | What it validates |
|---|---|
| **Component-to-DOM** | Passing props yields the correct rendered output in the DOM |
| **User events** | Simulating clicks, typing, and form submission triggers correct UI responses |
| **Component-to-hook/state** | Internal `useState` or custom hook changes produce the expected visual updates |

### Why a `<LoginForm />` test is integration, not unit

Testing `<LoginForm />` requires all of the following to work together:

```typescript
render(<LoginForm />);                          // Renders JSX into virtual DOM
await userEvent.type(input, 'user@test.com');   // Processes browser-like events
await userEvent.click(button);                  // Coordinates sub-components (<Input />, <Button />)
expect(screen.getByText('Welcome')).toBeInTheDocument(); // Asserts on the rendered DOM
```

Because you are testing the collaboration between your code, React's rendering engine, and the DOM wrapper, this is fundamentally an integration test.

### What not to mock

To keep this layer valuable, **do not mock child components**. Avoid the legacy "shallow rendering" pattern:

```typescript
// ✗ Anti-pattern — shallow rendering mocks child components
shallow(<Dashboard><Sidebar /><ProfileCard /></Dashboard>);

// ✓ Good — render the full component tree
render(<Dashboard />);
```

**Mock only at the boundaries** of this layer:
- **Network requests** — use MSW (Mock Service Worker) or `jest.mock` on `@/api/requests/`
- **Global routing navigation** — wrap with `MemoryRouter` and assert on URL changes

---

## What to Test

### Page-level components wired to their hooks

- Feed page rendering posts from `useFeed`
- Profile page displaying user data from `useUserProfile`
- Chat window using `useChatSocket`
- Search results from `useSearch`

### Form + hook + API flows

- Login form → `useLoginForm` → `authenticateUser` → success/error displayed
- Signup form → `useSignupForm` → `signupUser` → navigation to activation
- Create post form → `useCreatePostForm` → post appears in feed

### Conditional rendering

- Loading spinners while data is fetching
- Empty state when API returns no results
- Error boundary fallback when a child component throws
- Redirect to login when user is unauthenticated

### Layout and providers

- Mantine `MantineProvider` wrapping children correctly
- Theme context propagated via `useTheme`
- `ErrorBoundary` wrapping page content
- Protected route (`PrivateRoute`) redirecting unauthenticated users

---

## Patterns

### 1. Render the real component, mock the network

Mock the API request layer so no real HTTP calls are made, but the full component tree renders.

```typescript
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

jest.mock('@/api/requests/postRequests', () => ({
    fetchPosts: jest.fn(),
}));

const mockFetchPosts = fetchPosts as jest.Mock;

const renderWithProviders = (ui: React.ReactElement) => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
    });
    return render(
        <QueryClientProvider client={queryClient}>
            <MantineProvider>{ui}</MantineProvider>
        </QueryClientProvider>
    );
};
```

### 2. Test complete user flows

Click a button → wait for async updates → assert on the DOM.

```typescript
it('should display posts after loading', async () => {
    mockFetchPosts.mockResolvedValue({ data: [{ id: '1', content: 'Hello' }] });

    renderWithProviders(<FeedPage />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
    await waitFor(() => {
        expect(screen.getByText('Hello')).toBeInTheDocument();
    });
});
```

### 3. Test error states

Mock a rejection and assert the fallback UI renders.

```typescript
it('should show error message on API failure', async () => {
    mockFetchPosts.mockRejectedValue(new Error('Network error'));

    renderWithProviders(<FeedPage />);

    await waitFor(() => {
        expect(screen.getByText(/network error/i)).toBeInTheDocument();
    });
});
```

### 4. Test navigation and routing

Render a `MemoryRouter` and verify page transitions.

```typescript
import { MemoryRouter, Routes, Route } from 'react-router-dom';

it('should navigate to profile on avatar click', async () => {
    render(
        <MemoryRouter initialEntries={['/feed']}>
            <Routes>
                <Route path="/feed" element={<FeedPage />} />
                <Route path="/profile" element={<ProfilePage />} />
            </Routes>
        </MemoryRouter>
    );

    await userEvent.click(screen.getByTestId('avatar'));
    expect(screen.getByText(/profile/i)).toBeInTheDocument();
});
```

### 5. Wrap providers in a shared helper

Avoid repeating `QueryClientProvider` + `MantineProvider` + `BrowserRouter` in every test.

```typescript
// test/utils/testUtils.tsx
export const createTestWrapper = () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    return ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            <MantineProvider>{children}</MantineProvider>
        </QueryClientProvider>
    );
};
```

---

## Storybook as an Integration Testing Engine

Storybook belongs primarily in this integration layer. While it started as a visual component catalogue, it now functions as a browser-based testing engine that covers rendering, interactions, visual regression, and accessibility — all without a real backend.

### Where Storybook fits in the testing pyramid

| Scope | Layer | Storybook role |
|---|---|---|
| Atomic components (Button, Badge, Icon) | Unit-like | Each story is a pure prop permutation — feed props in, assert DOM out |
| Composed components (Form, Card, NavMenu) | **Integration** | `play` function simulates user flows; MSW decorators mock API calls |
| Full-page layouts (Dashboard, ProfilePage) | **Integration** | Multiple components render together with providers and mocked network |
| Multi-page user journeys | E2E (not Storybook) | Use Playwright or Cypress for real auth, DB, and page navigation |

### Capabilities relevant to this layer

#### 1. Interaction tests via the `play` function

Simulates user behavior inside a real browser, equivalent to RTL `userEvent` but with visual playback:

```typescript
// Button.stories.tsx
export const Submit: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button'));
        await expect(canvas.getByText('Submitted!')).toBeInTheDocument();
    },
};
```

**Advantage over Jest/RTL:** You can watch each step replay in the Storybook UI panel, making debugging failures visual instead of reading terminal output.

#### 2. Visual regression testing (Chromatic)

Storybook + Chromatic takes pixel-perfect snapshots of every story and compares them across commits:

```bash
npx chromatic --project-token=<token>
```

Catches unintended CSS changes (broken layouts, wrong colours, overlapping elements) that no DOM assertion can detect.

#### 3. Automated a11y scanning

The `@storybook/addon-a11y` addon runs `axe-core` against every story:

```typescript
export const Default: Story = {
    parameters: {
        a11y: {
            config: { rules: [{ id: 'color-contrast', enabled: true }] },
        },
    },
};
```

Highlights contrast failures, missing ARIA labels, and invalid DOM structure directly in the Storybook UI.

#### 4. Mocked API states with MSW

Combine Storybook decorators with MSW to test every network scenario:

```typescript
// ProfileCard.stories.tsx
export const Loading: Story = {
    parameters: {
        msw: { handlers: [http.get('/api/profile', () => HttpResponse.json(null))] },
    },
};

export const WithData: Story = {
    parameters: {
        msw: { handlers: [http.get('/api/profile', () => HttpResponse.json({ name: 'Alice' }))] },
    },
};

export const Error: Story = {
    parameters: {
        msw: { handlers: [http.get('/api/profile', () => new HttpResponse(null, { status: 500 }))] },
    },
};
```

This lets you reliably test loading, empty, success, and error states that are difficult to reproduce consistently in E2E tests.

### Storybook vs. traditional Jest/RTL integration tests

| Aspect | Jest + RTL | Storybook + test runner |
|---|---|---|
| Environment | Node.js (jsdom) | Real browser (Chromium via Playwright) |
| Debugging | Terminal logs, `screen.debug()` output | Visual panel, live inspect element |
| CSS/layout verification | Impossible (no real rendering engine) | Pixel-perfect snapshots via Chromatic |
| Interaction testing | `userEvent` in test files | `play` function inside stories |
| CI speed | Fast (no browser launch) | Slower but still practical per-component |
| Reuse | Test files are separate from dev | Same story used for dev + test + visual review |

### When to use which

- **Use Jest/RTL** for pure logic assertions (hook state, callback arguments, computed values).
- **Use Storybook** for visual, interactive, and a11y coverage of your component library.
- **Use both** — they complement each other. A component can have RTL integration tests for data flow and Storybook stories for visual/interaction coverage.

### Key anti-patterns

- **Don't treat Storybook as a unit test runner for atomic components only.** Its real value in this layer is the `play` function + MSW integration for composed/interactive components.
- **Don't duplicate interaction tests.** If a `play` function already covers a user flow in Storybook, avoid rewriting the same scenario as an RTL test.
- **Don't skip visual regression.** DOM-based assertions cannot catch CSS bugs — Chromatic (or equivalent) is the only way to verify layout integrity.

---

## Anti-Patterns

### 1. Mocking too deep

Mocking every hook and utility defeats the purpose of integration tests — no real code runs.

```typescript
// ✗ Anti-pattern
jest.mock('@/services/hook/feed/useFeed', () => ({ useFeed: jest.fn() }));
jest.mock('@/services/hook/auth/useJwtAuth', () => ({ useJwtAuth: jest.fn() }));
jest.mock('@/services/hook/shared/useTheme', () => ({ useTheme: jest.fn() }));
```

**Fix:** Mock only the network layer (`api/requests/`). Let hooks and components run for real.

### 2. Testing too shallow

Only checking that a component renders without asserting on the data flow misses the point.

```typescript
// ✗ Anti-pattern — no assertion on actual data
it('renders feed page', () => {
    renderWithProviders(<FeedPage />);
    expect(screen.getByTestId('feed-page')).toBeInTheDocument();
});
```

**Fix:** Mock API responses and assert that real data renders in the DOM.

### 3. Ignoring async behavior

Forgetting to `await` or `waitFor` async updates leads to false positives.

```typescript
// ✗ Anti-pattern
it('loads posts', () => {
    renderWithProviders(<FeedPage />);
    expect(screen.getByText('Post')).toBeInTheDocument(); // May pass before fetch completes
});

// ✓ Good
it('loads posts', async () => {
    renderWithProviders(<FeedPage />);
    await waitFor(() => expect(screen.getByText('Post')).toBeInTheDocument());
});
```

### 4. Testing layout in every test

Re-asserting that MantineProvider or Navbar renders in every page test adds noise.

**Fix:** Write one dedicated layout test, and skip layout assertions in page-level tests.

### 5. No isolation between tests

Shared `QueryClient` state or global mocks leaking across tests.

**Fix:** Create a fresh `QueryClient` per test (use `renderWithProviders` helper) and clear mocks in `beforeEach`.

### 6. Skipping empty states

**Problem:** Only testing when data exists, missing the empty array case.

```typescript
// ✗ Anti-pattern — no test for empty feed
it('renders posts', async () => {
    mockFetchPosts.mockResolvedValue({ data: [{ id: '1' }] });
    ...
});

// ✓ Good — also test empty state
it('shows empty message when feed has no posts', async () => {
    mockFetchPosts.mockResolvedValue({ data: [] });
    renderWithProviders(<FeedPage />);
    await waitFor(() => {
        expect(screen.getByText(/no posts/i)).toBeInTheDocument();
    });
});
```

**Fix:** Every data-fetching component should have at least three tests: loading, data, and empty/error states.

### 7. Missing accessibility checks

**Problem:** Assertions cover only visual content, not keyboard navigation or screen reader output.

**Fix:** Use `@testing-library/jest-dom` matchers like `toHaveAccessibleName` or add a dedicated `jest-axe` check for critical interactions.

```typescript
it('submit button has accessible name', () => {
    render(<LoginForm />);
    expect(screen.getByRole('button', { name: /log in/i })).toHaveAccessibleName();
});
```

---

## File Naming Convention

```
test/
└── integration/
    ├── pages/
    │   ├── FeedPage.test.tsx
    │   ├── LoginPage.test.tsx
    │   ├── ProfilePage.test.tsx
    │   └── ChatPage.test.tsx
    ├── forms/
    │   ├── LoginForm.test.tsx
    │   ├── SignupForm.test.tsx
    │   └── CreatePostForm.test.tsx
    └── layout/
        ├── Navbar.test.tsx
        ├── PrivateRoute.test.tsx
        └── ErrorBoundary.test.tsx
```

---

## Setup Notes

- Need `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`
- TanStack Query tests require `QueryClientProvider` with `retry: false` to prevent flaky timeouts
- Routing tests need `MemoryRouter` instead of `BrowserRouter`
- Add `test/integration/` to `roots` in `jest.config.cjs` and create a `test/utils/testUtils.tsx` shared wrapper

---

## Quick Checklist

| Rule | Applies |
|---|---|---|
| Arrange-Act-Assert structure | ✓ |
| Every React component test is an integration test | ✓ |
| Mock the network layer, not the hooks | ✓ |
| Render full component trees — no shallow rendering | ✓ |
| Mock only at boundaries (network, routing) | ✓ |
| Test success / error / empty / loading states | ✓ |
| Use `waitFor` for async assertions | ✓ |
| Fresh `QueryClient` per test | ✓ |
| Shared wrapper helper for providers | ✓ |
| Include accessibility checks | ✓ |
| Don't test the framework | ✓ |
