import AuthContainer from '../../components/auth/AuthContainer.js';

/**
 * AuthPage - Authentication page
 * @returns {{ mount: Function, destroy: Function }}
 */
export function AuthPage() {
  let instance = null;

  return {
    mount(container) {
      instance = AuthContainer();
      return instance.mount(container);
    },

    destroy() {
      instance?.destroy();
      instance = null;
    }
  };
}

export default AuthPage;
