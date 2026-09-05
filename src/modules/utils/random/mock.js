/**
 * Creates a mock RandomUtils for testing
 * @param {Object} overrides - Functions to override
 * @returns {RandomUtils}
 */
export function createMockRandomUtils(overrides = {}) {
  return {
    pfpSourceLinkBeam: "https://api.boringavatars.dev/api/avatar?variant=beam",
    pfpSourceLinkBeamMarble: "https://api.boringavatars.dev/api/avatar?variant=marble",
    pfpSourceLinkEmoji: "https://api.dicebear.com/8.x/fun-emoji/svg/",
    generatePfp: vi.fn((type) => `https://mock.pfp/${type}`),
    generatePfpUrls: vi.fn((num, type) => ({
      getUrl: vi.fn(() => `https://mock.pfp/${type}`),
      getAllUrls: vi.fn(() => Array(num).fill(`https://mock.pfp/${type}`)),
    })),
    uuid: vi.fn(() => 'mock-uuid-1234'),
    generateId: vi.fn((len = 8) => 'mock-id'),
    ...overrides,
  };
}