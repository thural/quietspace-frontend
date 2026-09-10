import { signoutService } from '@/services/auth/SignoutService.js';
import { navigatePath } from '@/modules/router/index.js';
import Typography from '@/components/shared/Typography.js';

/**
 * SignoutPage - Handles user sign-out
 * @returns {{ mount: Function, destroy: Function }}
 */
export function SignoutPage() {
  let root = null;
  let signoutPromise = null;

  return {
    async mount(container) {
      signoutPromise = signoutService.execute();
      const result = await signoutPromise;

      root = document.createElement('div');

      if (!result.success) {
        root.appendChild(Typography({ type: 'h1', textContent: `Error in signout! Error: ${result.error || 'Unknown error'}` }).mount(root));
      } else {
        navigatePath('/login');
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (signoutPromise) {
        // Don't await - cleanup on navigation
        signoutPromise.catch(() => {});
      }
      root?.remove();
      root = null;
    }
  };
}

export default SignoutPage;