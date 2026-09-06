/**
 * Create a mock StompUtils for testing.
 * @param {Object} overrides - Mock function overrides
 * @returns {import('./types.js').StompUtils}
 */
export function createMockStompUtils(overrides = {}) {
  return {
    createStompClient: vi.fn().mockReturnValue({}),
    handleStompError: vi.fn().mockReturnValue(new Error('mock')),
    openStompConnection: vi.fn().mockResolvedValue({}),
    sendStompMessage: vi.fn(),
    subscribeToDestination: vi.fn().mockReturnValue({ unsubscribe: vi.fn() }),
    disconnectStompClient: vi.fn(),
    setStompAutoReconnect: vi.fn(),
    ...overrides,
  };
}
