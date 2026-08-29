import { useActivationForm } from '@/services/hook/auth/useActivationForm.js';
import Typography from '../shared/Typography.js';
import GradientButton from '../shared/buttons/GradientButton.js';
import OutlineButton from '../shared/buttons/OutlineButton.js';
import FormStyled from '../shared/FormStyled.js';
import CountdownTimer from '../shared/CountdownTimer.js';
import ErrorComponent from '../shared/errors/ErrorComponent.js';

/**
 * ActivationForm - Account activation form
 * @param {Object} options
 * @param {Function} options.setAuthState - Auth state setter
 * @param {Object} options.authState - Current auth state
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ActivationForm({ setAuthState, authState }) {
  let root = null;
  let formInstance = null;
  let timerInstance = null;
  let submitBtn = null;
  let resendBtn = null;
  let handleSubmit = null;
  let handleResendCode = null;

  try {
    const data = useActivationForm({ setAuthState, authState });
    handleSubmit = data.handleSubmit;
    handleResendCode = data.handleResendCode;
  } catch (error) {
    console.error(error);
    return ErrorComponent({ message: `error on activation form: ${error.message}` });
  }

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;gap:1rem;align-items:center;';

      root.appendChild(Typography({ type: 'h2', textContent: 'Account Activation' }).mount(root));
      root.appendChild(Typography({ textContent: 'enter code sent to your email:' }).mount(root));
      root.appendChild(Typography({ textContent: authState?.formData?.email || '' }).mount(root));

      const formEl = FormStyled({ className: 'activation-form' });
      formEl.mount(root);

      const pinInput = document.createElement('input');
      pinInput.type = 'number';
      pinInput.name = 'activationCode';
      pinInput.maxLength = 6;
      pinInput.placeholder = '------';
      pinInput.style.cssText = 'width:100%;padding:0.75rem;border-radius:1rem;background:#fafafa;border:1px solid #dcdcdc;font-size:1.5rem;letter-spacing:0.5rem;text-align:center;';
      root.appendChild(pinInput);

      timerInstance = CountdownTimer({ period: 60000, timeUpMessage: 'code has expired, get a new code' });
      timerInstance.mount(root);

      submitBtn = GradientButton({ name: 'submit', onClick: handleSubmit });
      submitBtn.mount(root);

      root.appendChild(Typography({ textContent: "haven't received a code?" }).mount(root));

      resendBtn = OutlineButton({ name: 'resend code', onClick: handleResendCode });
      resendBtn.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      timerInstance?.destroy();
      submitBtn?.destroy();
      resendBtn?.destroy();
      root?.remove();
      root = null;
    }
  };
}

export default ActivationForm;
