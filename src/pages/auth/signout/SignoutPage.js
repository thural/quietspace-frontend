import { signoutService } from '@/services/auth/SignoutService.js';
import LoaderStyled from '@/components/shared/LoaderStyled.js';
import Typography from '@/components/shared/Typography.js';

/**
 * SignoutPage - Handles user sign-out
 * @returns {{ mount: Function, destroy: Function }}
 */
export function SignoutPage() {
  let root = null;
  let loaderInstance = null;
  let signoutPromise = null;

  return {
    async mount(container) {
      signoutPromise = signoutService.execute();
      const { isLoading, isError, error } = await signoutPromise;

      root = document.createElement('div');

      if (isLoading) {
        loaderInstance = LoaderStyled();
        loaderInstance.mount(root);
      } else if (isError) {
        root.appendChild(Typography({ type: 'h1', textContent: `Error in signout! Error: ${error}` }).mount(root));
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (signoutPromise) {
        // Don't await - cleanup on navigation
        signoutPromise.catch(() => {});
      }
      loaderInstance?.destroy();
      root?.remove();
      root = null;
      loaderInstance = null;
    }
  };
}

export default SignoutPage;
