# Integration Testing Guide

## Philosophy

Integration tests verify that multiple units work together correctly. They bridge the gap between isolated unit tests and full E2E tests — real enough to catch wiring bugs, but fast enough to run on every commit.

A good integration test answers: *"When the user interacts with this component, does the data flow from the UI through the hooks and into the store/API layer as expected?"*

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
|---|---|
| Mock the network layer, not the hooks | ✓ |
| Render full components, not fragments | ✓ |
| Test success / error / empty / loading states | ✓ |
| Use `waitFor` for async assertions | ✓ |
| Fresh `QueryClient` per test | ✓ |
| Shared wrapper helper for providers | ✓ |
