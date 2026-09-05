/**
 * Create a mock WebSocketService for testing.
 * @param {Object} overrides - Mock function overrides
 * @returns {import('./types.js').WebSocketService}
 */
export function createMockWebSocketService(overrides = {}) {
  return {
    connect: vi.fn().mockResolvedValue(undefined),
    disconnect: vi.fn(),
    subscribe: vi.fn().mockReturnValue(vi.fn()),
    send: vi.fn(),
    onConnectionChange: vi.fn(),
    ...overrides,
  };
}