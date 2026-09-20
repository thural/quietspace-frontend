import { vi } from 'vitest';

export function createMockRateLimitService(overrides = {}) {
  return {
    recordFailure: vi.fn(() => ({ attempts: 1, maxAttempts: 5, isLocked: false, remainingAttempts: 4 })),
    recordSuccess: vi.fn(),
    checkLockout: vi.fn(() => ({ isLocked: false })),
    getStatus: vi.fn(() => ({ attempts: 0, maxAttempts: 5, isLocked: false, remainingAttempts: 5 })),
    clearLockout: vi.fn(),
    reset: vi.fn(),
    ...overrides,
  };
}