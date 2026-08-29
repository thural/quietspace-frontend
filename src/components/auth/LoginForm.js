import { useLoginForm } from '@/services/hook/auth/useLoginForm.js';
import TextInputStyled from '../shared/TextInputStyled.js';
import PassInput from '../shared/PassInput.js';
import InputBoxStyled from '../shared/InputBoxStyled.js';
import FormStyled from '../shared/FormStyled.js';
import GradientButton from '../shared/buttons/GradientButton.js';
import OutlineButton from '../shared/buttons/OutlineButton.js';
import Typography from '../shared/Typography.js';
import LoaderStyled from '../shared/LoaderStyled.js';
import ErrorComponent from '../shared/errors/ErrorComponent.js';

/**
 * LoginForm - User login form
 * @param {Object} options
 * @param {Function} options.setAuthState - Auth state setter
 * @param {Object} options.authState - Current auth state
 * @returns {{ mount: Function, destroy: Function }}
 */
export function LoginForm({ setAuthState, authState }) {
  let root = null;
  let currentLoader = null;
  let loginBtn = null;
  let signupBtn = null;

  try {
    const data = useLoginForm({ setAuthState, authState });
    const { formData, isAuthenticating, isError, error, handleLoginForm, handleFormChange, handleSignupBtn } = data;

    return {
      mount(container) {
        root = document.createElement('div');
        root.style.cssText = 'display:flex;flex-direction:column;gap:1rem;align-items:center;';

        root.appendChild(Typography({ type: 'h2', textContent: 'login' }).mount(root));

        const emailInput = TextInputStyled({ name: 'email', placeholder: 'username or email', value: formData.email, handleChange: handleFormChange });
        const passInput = PassInput({ name: 'password', value: formData.password, handleChange: handleFormChange });

        const inputBox = InputBoxStyled({ children: [] });
        inputBox.mount(root);

        const formEl = FormStyled({});
        const formRoot = formEl.mount(root);

        const inputsWrapper = document.createElement('div');
        inputsWrapper.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';
        emailInput.mount(inputsWrapper);
        passInput.mount(inputsWrapper);
        formRoot.appendChild(inputsWrapper);

        loginBtn = GradientButton({ name: 'login', onClick: handleLoginForm });
        loginBtn.mount(root);

        root.appendChild(Typography({ type: 'h4', textContent: "don't have an account?" }).mount(root));

        signupBtn = OutlineButton({ name: 'signup', onClick: handleSignupBtn });
        signupBtn.mount(root);

        container.appendChild(root);
        return root;
      },

      destroy() {
        loginBtn?.destroy();
        signupBtn?.destroy();
        root?.remove();
        root = null;
      }
    };
  } catch (error) {
    console.error(error);
    return {
      mount(container) {
        root = ErrorComponent({ message: `error on login form: ${error.message}` });
        return root.mount(container);
      },
      destroy() { root?.destroy?.(); }
    };
  }
}

export default LoginForm;
