/**
 * Creates a mock StorageUtils for testing
 * @param {Object} overrides - Functions to override
 * @returns {StorageUtils}
 */
export function createMockStorageUtils(overrides = {}) {
  const mockStore = new Map();
  const mockSessionStore = new Map();
  
  return {
    STORAGE_KEYS: {
      THEME: 'theme',
      AUTH_TOKEN: 'auth_token',
      REFRESH_TOKEN: 'refresh_token',
      USER_PREFERENCES: 'user_preferences',
      DRAFT_POST: 'draft_post',
      DRAFT_COMMENT: 'draft_comment',
      OFFLINE_QUEUE: 'offline_queue',
      NOTIFICATION_PERMISSION: 'notification_permission',
      LAST_FEED_SCROLL: 'last_feed_scroll',
      CHAT_SETTINGS: 'chat_settings',
    },
    get: vi.fn((key, def) => mockStore.has(key) ? mockStore.get(key) : def),
    set: vi.fn((key, value) => mockStore.set(key, value)),
    remove: vi.fn((key) => mockStore.delete(key)),
    clear: vi.fn(() => mockStore.clear()),
    getSession: vi.fn((key, def) => mockSessionStore.has(key) ? mockSessionStore.get(key) : def),
    setSession: vi.fn((key, value) => mockSessionStore.set(key, value)),
    removeSession: vi.fn((key) => mockSessionStore.delete(key)),
    getLocalThemeMode: vi.fn(() => false),
    setLocalThemeMode: vi.fn(),
    ...overrides,
  };
}