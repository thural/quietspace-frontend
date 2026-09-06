/**
 * Create a mock ErrorService for testing.
 * @param {Object} overrides - Override specific methods
 * @returns {import('./types.js').ErrorService}
 */
export function createMockErrorService(overrides = {}) {
  return {
    createPresenterErrorBoundary: vi.fn(() => vi.fn()),
    withServiceBoundary: vi.fn(() => vi.fn()),
    tryCatch: vi.fn(() => vi.fn()),
    destroyComponentPair: vi.fn(),
    mountFallbackUI: vi.fn(() => ({ destroy: vi.fn() })),
    initErrorHandling: vi.fn(),
    errorReporter: vi.fn(),
    registerErrorHandler: vi.fn(),
    getErrorHandler: vi.fn(),
    removeErrorHandler: vi.fn(),
    handleError: vi.fn(),
    classifyError: vi.fn(),
    getUserMessage: vi.fn(),
    getSeverity: vi.fn(),
    ...overrides,
  };
}
