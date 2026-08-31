import { signout } from '@/services/hook/auth/authActionsService.js';
import { tokenRefreshService } from '@/services/hook/auth/tokenRefreshService.js';
import { useAuthStore } from '@/services/store/zustand.js';
import { clearQueryCache } from '@/core/queryCache.js';
import { navigatePath } from '@/services/hook/shared/navigationService.js';

/**
 * Performs user sign-out and returns status.
 * @returns {{ isLoading: boolean, isError: boolean, error: Error|null }}
 */
export function createSignout() {
  let isLoading = false;
  let isError = false;
  let error = null;

  const { stopTokenAutoRefresh } = tokenRefreshService();

  const execute = async () => {
    isLoading = true;
    isError = false;
    error = null;

    stopTokenAutoRefresh();
    const result = await signout();

    if (result.success) {
      clearQueryCache();
      useAuthStore.getState().resetAuthData();
      useAuthStore.getState().setIsAuthenticated(false);
      navigatePath('/login');
    } else {
      useAuthStore.getState().resetAuthData();
      error = result.error;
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

export default createSignout;
