import { authService } from "@/services/auth/AuthService";
import { clearQueryCache } from "@/modules/cache";
import { DomainErrorCode } from "@error-module/domainErrorCode.js";

export class SignoutService {
  #authService;

  constructor(authServiceInstance = authService) {
    this.#authService = authServiceInstance;
  }

  async execute() {
    try {
      this.#authService.stopTokenAutoRefresh();

      const result = await this.#authService.signout();

      if (result.success) {
        clearQueryCache();
        return { success: true, data: undefined };
      } else {
        return result;
      }
    } catch (err) {
      return {
        success: false,
        error: err.message,
        code: DomainErrorCode.SERVER_ERROR,
      };
    }
  }

  destroy() {}
}

export const signoutService = new SignoutService();

export function createMockSignoutService(overrides = {}) {
  return {
    execute: async () => ({ success: true, data: undefined }),
    destroy: () => {},
    ...overrides,
  };
}