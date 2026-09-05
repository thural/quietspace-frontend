/**
 * Create a mock PersistenceService for testing.
 * @param {Object} overrides - Override specific methods
 * @returns {import('./types.js').PersistenceService}
 */
export function createMockPersistenceService(overrides = {}) {
  const store = {};
  const sessionStore = {};

  return {
    get: vi.fn((key) => store[key] ?? null),
    set: vi.fn((key, value) => { store[key] = value; }),
    remove: vi.fn((key) => { delete store[key]; }),
    clear: vi.fn(() => { Object.keys(store).forEach((k) => delete store[k]); }),
    getSession: vi.fn((key) => sessionStore[key] ?? null),
    setSession: vi.fn((key, value) => { sessionStore[key] = value; }),
    removeSession: vi.fn((key) => { delete sessionStore[key]; }),
    clearSession: vi.fn(() => { Object.keys(sessionStore).forEach((k) => delete sessionStore[k]); }),
    ...overrides,
  };
}
