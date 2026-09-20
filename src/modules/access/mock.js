import { vi } from 'vitest';

export function createMockAccessControlService(overrides = {}) {
  return {
    setClaims: vi.fn(),
    clearClaims: vi.fn(),
    hasRole: vi.fn(() => false),
    hasPermission: vi.fn(() => false),
    can: vi.fn(() => true),
    ...overrides,
  };
}