/**
 * Create a mock OfflineService for testing.
 * @param {Object} overrides - Override specific methods
 * @returns {import('./types.js').OfflineService}
 */
export function createMockOfflineService(overrides = {}) {
  return {
    configure: vi.fn(),
    getConfig: vi.fn(() => ({ swPath: '/sw.js', scope: '/', updateEventName: 'pwa:update-available' })),
    register: vi.fn(() => Promise.resolve(null)),
    isUpdateAvailable: vi.fn(() => false),
    skipWaiting: vi.fn(() => Promise.resolve()),
    onUpdateAvailable: vi.fn(() => vi.fn()),
    getRegistration: vi.fn(() => null),
    isBackgroundSyncSupported: vi.fn(() => false),
    requestBackgroundSync: vi.fn(() => Promise.resolve(false)),
    onSWMessage: vi.fn(() => vi.fn()),
    ...overrides,
  };
}
