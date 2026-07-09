# Unit Testing Guide

## Philosophy

Test real behavior, not implementation details. A test should break only when the *observable contract* of the unit changes, not when internals are refactored.

### Arrange-Act-Assert

Structure every test in three clear phases:

```typescript
it('should return validated result when input is valid', () => {
    // Arrange — set up inputs and mocks
    const input = { email: 'test@test.com', password: 'Password1' };

    // Act — invoke the unit under test
    const result = validateLoginInput(input);

    // Assert — check the outcome
    expect(result.success).toBe(true);
});
```

### Test naming

Name tests as `should [expected behavior] when [condition]`. This makes failure messages readable at a glance.

```typescript
// ✓ Good
it('should set error state when API call fails', () => { ... });
it('should redirect to login when token expires', () => { ... });

// ✗ Unclear
it('useLoginForm error handling', () => { ... });
```

### Don't test the framework

Do not assert on React internals, TanStack Query cache state, or third-party library behavior. Trust that the framework works — test that *your* code uses it correctly.

```typescript
// ✗ Anti-pattern: testing React's useState
expect(component.state()).toEqual({ isLoading: true });

// ✓ Good: test the observable effect
expect(screen.getByRole('status')).toBeInTheDocument();
```

### Storybook for presentational components

For atomic/presentational components (Button, Badge, Icon), **Storybook stories serve as unit-level tests**. Each story defines a distinct prop permutation and verifies the component renders without crashing.

Use stories for visual prop coverage; reserve Jest/RTL for logic-heavy hooks and utilities.

> **For interactive or composed components** (forms, cards with API data), Storybook crosses into the integration layer. See the [integration testing guide](./integration-testing-guide.md#storybook-as-an-integration-testing-engine) for details.

---

## Patterns

### 1. Mock at the module boundary

Mock the layer *below* the unit under test, not the unit's own internals.

```typescript
// ✓ Good: mock the utility module the hook depends on
jest.mock('@/utils/jwtAuthUtils', () => ({
    authenticateUser: jest.fn(),
}));

// ✗ Bad: mock the hook itself to capture its callbacks
jest.mock('@/services/hook/auth/useJwtAuth', () => ({
    useJwtAuth: jest.fn(),
}));
```

### 2. Test through public API

Drive the unit through its exposed interface (`handleSubmit`, `handleChange`, etc.) and assert on the resulting state.

```typescript
// ✓ Good: call handleSubmit and check state
await act(async () => {
    await result.current.handleSubmit({ preventDefault: jest.fn() } as any);
});
expect(result.current.isLoading).toBe(false);

// ✗ Bad: extract callbacks from a mocked hook and invoke them manually
const callbacks = {};
useJwtAuth.mockImplementation((opts) => { callbacks.onSuccess = opts.onSuccessFn; });
callbacks.onSuccess(); // tests the stub, not the hook
```

### 3. Stub collaborators, exercise the real unit

If the hook composes `useTimer`, mock `useTimer`. If it calls `signupUser`, mock `signupUser`. The hook itself runs for real.

```typescript
jest.mock('@/services/hook/common/useTimer', () => ({
    useTimer: jest.fn(),
}));
jest.mock('@/utils/jwtAuthUtils', () => ({
    signupUser: jest.fn(),
}));

const { result } = renderHook(() => useSignupForm(setAuthState, authState));
```

### 4. Test both success and error paths

Let the mock invoke the relevant callback to simulate each path.

```typescript
// Success
mockSignupUser.mockImplementation(async ({ onLoadFn, onSuccessFn }) => {
    onLoadFn();
    onSuccessFn();
});
await act(async () => {
    await result.current.handleSubmit(/* ... */);
});
expect(setAuthState).toHaveBeenCalledWith({ page: AuthPages.ACTIVATION });

// Failure
mockSignupUser.mockImplementation(async ({ onLoadFn, onErrorFn }) => {
    onLoadFn();
    onErrorFn(new Error('failed'));
});
await act(async () => {
    await result.current.handleSubmit(/* ... */);
});
expect(result.current.isError).toBe(true);
```

### 5. Test initial state

Verify the hook returns sensible defaults before any interaction.

```typescript
it('should initialize with default state', () => {
    const { result } = renderHook(() => useSignupForm(setAuthState, authState));
    expect(result.current.isLoading).toBe(false);
    expect(result.current.isError).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.formData).toEqual({ /* ... */ });
});
```

### 6. Use `objectContaining` / `expect.objectContaining` for partial matches

Avoid brittle assertions that require exact object shapes.

```typescript
expect(setAuthState).toHaveBeenCalledWith({
    page: AuthPages.ACTIVATION,
    formData: expect.objectContaining({ password: 'samepass' }),
});
```

### 7. Keep mocks clean in `beforeEach`

Reset all mocks before every test to prevent leakage.

```typescript
beforeEach(() => {
    jest.clearAllMocks();
    // Re-stub shared mocks
    useTimer.mockReturnValue({ resetTimer, seconds: 100, minutes: 15 });
});
```

---

## Anti-Patterns

### 1. Callback capture

**Problem:** Mocking a hook, capturing the callbacks passed to it, and invoking them manually. This tests the mock, not the real code.

```typescript
// ✗ Anti-pattern
const onSuccessCaptured = {};
useJwtAuth.mockImplementation((opts) => {
    onSuccessCaptured.fn = opts.onSuccessFn;
});
onSuccessCaptured.fn(); // Nothing in the actual hook is exercised
```

**Fix:** Mock the underlying utility (`jwtAuthUtils`) and drive the hook through its public API (`handleSubmit`).

### 2. Testing implementation details

**Problem:** Asserting on internal state or private helpers that could change during refactoring.

```typescript
// ✗ Anti-pattern
expect(component.instance().internalState).toBe(x);
```

**Fix:** Assert only on the public contract — rendered output, returned values, or callback arguments.

### 3. Snapshot testing large objects

**Problem:** Snapshots of large API responses or complex state objects produce noisy diffs that are hard to review.

**Fix:** Use `toMatchObject`, `expect.objectContaining`, or explicit assertions on specific fields.

### 4. Shared mutable test data

**Problem:** Modifying a shared `authState` object across tests causes order-dependent failures.

```typescript
// ✗ Anti-pattern
const authState = { formData: { email: '' } }; // mutable, shared

// ✓ Good: define fresh data per-test or use factory functions
const createAuthState = (overrides = {}) => ({ formData: { email: '' }, ...overrides });
```

### 5. Testing mocked modules instead of real code

**Problem:** Over-mocking — mocking so many layers that no real code runs and the test passes vacuously.

**Fix:** Each test should exercise *some* real logic. If every dependency is mocked, consider whether the test adds value.

### 6. Forgetting edge cases

**Problem:** Only testing the happy path, missing boundary values, empty arrays, or null/undefined inputs.

```typescript
// ✗ Anti-pattern — only the sunny-day case
it('returns posts', () => {
    expect(getPosts([{ id: '1' }, { id: '2' }])).toHaveLength(2);
});

// ✓ Good — also test empty and error states
it('returns posts', () => {
    expect(getPosts([{ id: '1' }, { id: '2' }])).toHaveLength(2);
    expect(getPosts([])).toHaveLength(0);
    expect(getPosts(null)).toEqual([]);
    expect(getPosts(undefined)).toEqual([]);
});
```

---

### 7. Leaking `act` warnings

**Problem:** State updates inside `act()` are not properly awaited, causing React warnings.

```typescript
// ✗ Anti-pattern
act(() => { result.current.handleSubmit(event); });
// Missing await — state updates after this line are not flushed

// ✓ Good
await act(async () => {
    await result.current.handleSubmit(event);
});
```

---

## File Structure

```
test/
├── __mocks__/              # Global module mocks (e.g. apiPath)
├── api/
├── constants/
├── service/
│   ├── hook/
│   │   ├── auth/
│   │   ├── feed/
│   │   ├── chat/
│   │   └── ...
│   ├── service/
│   └── store/
└── utils/
```

Test files mirror source paths. A file at `src/services/hook/auth/useLoginForm.ts` has its tests at `test/service/hook/auth/useLoginForm.test.ts`.

---

## Quick Checklist

| Rule | Applies |
|---|---|---|
| Arrange-Act-Assert structure | ✓ |
| Mock the layer *below*, not the unit itself | ✓ |
| Test through the public API | ✓ |
| Cover success and error paths | ✓ |
| Cover edge cases (empty, null, boundary) | ✓ |
| Test initial/default state | ✓ |
| Use `act` + `await` for async flows | ✓ |
| Reset mocks in `beforeEach` | ✓ |
| Assert on contract, not implementation | ✓ |
| Don't test the framework | ✓ |
