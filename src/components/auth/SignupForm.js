import { useSignupForm } from '@/services/hook/auth/useSignupForm.js';
import TextInputStyled from '../shared/TextInputStyled.js';
import PassInput from '../shared/PassInput.js';
import InputBoxStyled from '../shared/InputBoxStyled.js';
import FormStyled from '../shared/FormStyled.js';
import GradientButton from '../shared/buttons/GradientButton.js';
import OutlineButton from '../shared/buttons/OutlineButton.js';
import Typography from '../shared/Typography.js';
import FullLoadingOverlay from '../shared/FullLoadingOverlay.js';
import ErrorComponent from '../shared/errors/ErrorComponent.js';

/**
 * SignupForm - User registration form
 * @param {Object} options
 * @param {Function} options.setAuthState - Auth state setter
 * @param {Object} options.authState - Current auth state
 * @returns {{ mount: Function, destroy: Function }}
 */
export function SignupForm({ setAuthState, authState }) {
  let root = null;
  let submitBtn = null;
  let loginBtn = null;

  try {
    const data = useSignupForm(setAuthState, authState);
    const { isLoading, isError, error, formData, handleSubmit, handleChange, handleLoginClick } = data;

    return {
      mount(container) {
        root = document.createElement('div');
        root.style.cssText = 'display:flex;flex-direction:column;gap:1rem;align-items:center;';

        root.appendChild(Typography({ type: 'h2', textContent: 'signup' }).mount(root));

        const formEl = FormStyled({});
        const formRoot = formEl.mount(root);

        const inputsWrapper = document.createElement('div');
        inputsWrapper.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

        ['username', 'firstname', 'lastname', 'email'].forEach(name => {
          TextInputStyled({ name, value: formData[name], handleChange }).mount(inputsWrapper);
        });
        PassInput({ name: 'password', value: formData.password, handleChange }).mount(inputsWrapper);
        PassInput({ name: 'confirmPassword', value: formData.confirmPassword, handleChange }).mount(inputsWrapper);

        formRoot.appendChild(inputsWrapper);

        submitBtn = GradientButton({ name: 'signup', onClick: handleSubmit });
        submitBtn.mount(root);

        root.appendChild(Typography({ type: 'h4', textContent: 'already have an account?' }).mount(root));

        loginBtn = OutlineButton({ name: 'login', onClick: handleLoginClick });
        loginBtn.mount(root);

        container.appendChild(root);
        return root;
      },

      destroy() {
        submitBtn?.destroy();
        loginBtn?.destroy();
        root?.remove();
        root = null;
      }
    };
  } catch (error) {
    console.error(error);
    return {
      mount(container) {
        root = ErrorComponent({ message: `error on signup form: ${error.message}` });
        return root.mount(container);
      },
      destroy() { root?.destroy?.(); }
    };
  }
}

export default SignupForm;
