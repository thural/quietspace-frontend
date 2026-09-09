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

  return {
    mount(container) {
      const { isLoading, isError, error } = signoutService.execute();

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
      loaderInstance?.destroy();
      root?.remove();
      root = null;
      loaderInstance = null;
    }
  };
}

export default SignoutPage;
