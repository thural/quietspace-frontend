/**
 * Create a mock ResultUtils for testing.
 * @param {Object} overrides - Mock function overrides
 * @returns {import('./types.js').ResultUtils}
 */
export function createMockResultUtils(overrides = {}) {
  return {
    toResult: vi.fn().mockResolvedValue({ success: true, data: undefined }),
    toSuccessResult: vi.fn().mockReturnValue({ success: true, data: undefined }),
    toErrorResult: vi.fn().mockReturnValue({ success: false, error: new Error('mock') }),
    isSuccess: vi.fn().mockReturnValue(true),
    isError: vi.fn().mockReturnValue(false),
    getData: vi.fn().mockReturnValue(null),
    getError: vi.fn().mockReturnValue(null),
    ...overrides,
  };
}
