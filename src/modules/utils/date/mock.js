/**
 * Creates a mock DateUtils for testing
 * @param {Object} overrides - Functions to override
 * @returns {DateUtils}
 */
export function createMockDateUtils(overrides = {}) {
  return {
    format: vi.fn((date) => String(date)),
    formatRelative: vi.fn(() => 'mock relative'),
    formatTimeAgo: vi.fn(() => 'mock ago'),
    parseISO: vi.fn((str) => new Date(str)),
    parseTimestamp: vi.fn((ts) => new Date(ts)),
    isDateExpired: vi.fn(() => false),
    getOffsetDateTime: vi.fn((offset) => new Date(Date.now() + (offset || 0)).toISOString()),
    diffInDays: vi.fn(() => 1),
    addDays: vi.fn((date, days) => new Date(new Date(date).getTime() + days * 86400000)),
    isToday: vi.fn(() => true),
    isYesterday: vi.fn(() => false),
    ...overrides,
  };
}