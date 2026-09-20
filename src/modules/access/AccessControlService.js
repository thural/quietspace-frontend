export class AccessControlService {
  #permissions = new Set();
  #roles = new Set();
  #userId = null;

  setClaims({ userId, roles = [], permissions = [] }) {
    this.#userId = userId;
    this.#roles = new Set(roles);
    this.#permissions = new Set(permissions);
  }

  clearClaims() {
    this.#userId = null;
    this.#roles.clear();
    this.#permissions.clear();
  }

  hasRole(role) {
    return this.#roles.has(role);
  }

  hasPermission(permission) {
    return this.#permissions.has(permission);
  }

  can(action, resource = null) {
    if (!this.hasPermission(action) && !this.hasRole('admin')) {
      return false;
    }

    if (resource && resource.ownerId) {
      return this.#userId === resource.ownerId;
    }

    return true;
  }
}

export const accessControlService = new AccessControlService();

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