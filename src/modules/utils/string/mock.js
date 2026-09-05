/**
 * Creates a mock StringUtils for testing
 * @param {Object} overrides - Functions to override
 * @returns {StringUtils}
 */
export function createMockStringUtils(overrides = {}) {
  return {
    FileSizeUnit: { B: "B", KB: "KB", MB: "MB", GB: "GB", TB: "TB" },
    getFirstThreeWords: vi.fn((str) => str.split(/\s+/).slice(0, 3).join(" ")),
    truncate: vi.fn((str, max) => str.slice(0, max)),
    truncateWords: vi.fn((str, max) => str.split(/\s+/).slice(0, max).join(" ")),
    formatFileSize: vi.fn((bytes) => `${bytes} B`),
    slugify: vi.fn((str) => str.toLowerCase().replace(/\s+/g, '-')),
    generateId: vi.fn(() => 'mock-id'),
    parseCount: vi.fn((n) => String(n)),
    toUpperFirstChar: vi.fn((str) => str ? str[0].toUpperCase() : undefined),
    processRecentText: vi.fn((str) => str.startsWith("##MP##") ? "shared a post" : str),
    extractId: vi.fn(() => 'mock-id'),
    escapeHtml: vi.fn((str) => String(str).replace(/&/g, '&')),
    unescapeHtml: vi.fn((str) => String(str).replace(/&/g, '&')),
    ...overrides,
  };
}