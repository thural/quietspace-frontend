import Typography from '../shared/Typography.js';
import BoxStyled from '../shared/BoxStyled.js';
import LoginForm from './LoginForm.js';
import SignupForm from './SignupForm.js';
import ActivationForm from './ActivationForm.js';

const AuthPages = { LOGIN: 'LOGIN', SIGNUP: 'SIGNUP', ACTIVATION: 'ACTIVATION' };

/**
 * AuthContainer - Manages authentication forms
 * @returns {{ mount: Function, destroy: Function }}
 */
export function AuthContainer() {
  let root = null;
  let currentForm = null;
  let authState = { page: AuthPages.LOGIN, formData: { email: '', password: '' } };

  function setAuthState(newState) {
    authState = typeof newState === 'function' ? newState(authState) : { ...authState, ...newState };
    renderForm();
  }

  function renderForm() {
    if (currentForm) {
      currentForm.destroy();
      const formContainer = root?.querySelector('.form-container');
      if (formContainer) formContainer.textContent = '';
    }

    const formContainer = root?.querySelector('.form-container');
    if (!formContainer) return;

    if (authState.page === AuthPages.SIGNUP) {
      currentForm = SignupForm({ setAuthState, authState });
    } else if (authState.page === AuthPages.LOGIN) {
      currentForm = LoginForm({ setAuthState, authState });
    } else if (authState.page === AuthPages.ACTIVATION) {
      currentForm = ActivationForm({ setAuthState, authState });
    }

    if (currentForm) currentForm.mount(formContainer);
  }

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:2rem;padding:2rem;';

      const greeting = document.createElement('div');
      greeting.className = 'greeting-text';
      greeting.style.cssText = 'text-align:center;margin-bottom:1rem;';
      greeting.appendChild(Typography({ type: 'h1', textContent: 'QuietSpace', style: { fontSize: '4rem' } }).mount(greeting));
      greeting.appendChild(Typography({ textContent: 'social media without distraction', style: { fontSize: '1.5rem' } }).mount(greeting));
      greeting.appendChild(Typography({ textContent: 'where free speech and privacy is the priority' }).mount(greeting));
      root.appendChild(greeting);

      const formContainer = document.createElement('div');
      formContainer.className = 'form-container';
      formContainer.style.cssText = 'width:100%;max-width:400px;';
      root.appendChild(formContainer);

      renderForm();
      container.appendChild(root);
      return root;
    },

    destroy() {
      currentForm?.destroy();
      root?.remove();
      root = null;
      currentForm = null;
    }
  };
}

export default AuthContainer;
