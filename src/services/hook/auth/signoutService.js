import { signout } from '@/services/hook/auth/authActionsService.js';
import { tokenRefreshService } from '@/services/hook/auth/tokenRefreshService.js';
import { useAuthStore } from '@/modules/store/stores.js';
import { clearQueryCache } from '@/modules/cache';
import { RouterService } from '@/modules/router/index.js';

/**
 * Signout service - handles all sign-out business logic.
 * Extracted from SignoutPage to keep pages free of business logic.
 * @returns {{ execute: Function, isLoading: boolean, isError: boolean, error: Error|null }}
 */
export function createSignoutService() {
  let isLoading = false;
  let isError = false;
  let error = null;

  const execute = async () => {
    isLoading = true;
    isError = false;
    error = null;

    try {
      const { stopTokenAutoRefresh } = tokenRefreshService();
      stopTokenAutoRefresh();

      const result = await signout();

      if (result.success) {
        clearQueryCache();
        useAuthStore.getState().resetAuthData();
        useAuthStore.getState().setIsAuthenticated(false);
        RouterService.navigatePath('/login');
      } else {
        useAuthStore.getState().resetAuthData();
        error = result.error;
        isError = true;
      }
    } catch (err) {
      useAuthStore.getState().resetAuthData();
      error = err;
      isError = true;
    }

    isLoading = false;
  };

  execute();

  return {
    get isLoading() { return isLoading; },
    get isError() { return isError; },
    get error() { return error; }
  };
}

export default createSignoutService;
