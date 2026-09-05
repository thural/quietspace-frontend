/**
 * Creates a mock DataUtils for testing
 * @param {Object} overrides - Functions to override
 * @returns {DataUtils}
 */
export function createMockDataUtils(overrides = {}) {
  return {
    isMatchingEntity: vi.fn((e, id) => e.id === id),
    isNotMatchingById: vi.fn((e, id) => e.id !== id),
    isMatchingById: vi.fn((e, id) => e.id === id),
    filterPageContentById: vi.fn((page, id) => ({ ...page, content: page.content.filter(e => e.id !== id) })),
    isPageIncludesEntity: vi.fn(() => false),
    isPageMatchesByNumber: vi.fn(() => false),
    transformInfinetePages: vi.fn((data) => data),
    setEntityContentSeen: vi.fn((page) => page),
    updateEntityContent: vi.fn((page) => page),
    pushToPageContent: vi.fn((data) => data),
    deepEqual: vi.fn(() => true),
    shallowEqual: vi.fn(() => true),
    mergeDeep: vi.fn((t, s) => ({ ...t, ...s })),
    formatPhotoData: vi.fn((type, data) => `data:${type};base64,${data}`),
    ...overrides,
  };
}