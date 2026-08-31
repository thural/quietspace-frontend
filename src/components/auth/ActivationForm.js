import { BaseView } from '@/core/BaseView';
import { activationFormService } from '@/services/hook/auth/activationFormService.js';
import { TypographyView } from '../shared/Typography.js';
import { GradientButtonView } from '../shared/buttons/GradientButton.js';
import { OutlineButtonView } from '../shared/buttons/OutlineButton.js';
import { FormStyledView } from '../shared/FormStyled.js';
import { CountdownTimerView } from '../shared/CountdownTimer.js';
import { ErrorComponentView } from '../shared/errors/ErrorComponent.js';

export class ActivationFormView extends BaseView {
  constructor({ setAuthState, authState }) {
    super({ setAuthState, authState });
    this._error = null;
    try {
      this._data = activationFormService({ setAuthState, authState });
    } catch (error) {
      this._error = error;
    }
  }

  template() { return `<div class="activation-form" style="display:flex;flex-direction:column;gap:1rem;align-items:center;"></div>`; }

  render() {
    if (this._error) {
      this.element = document.createElement('div');
      const err = new ErrorComponentView({ message: `error on activation form: ${this._error.message}` });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }
    return super.render();
  }

  mountChildren() {
    if (this._error) return;
    const { handleSubmit, handleResendCode } = this._data;

    const heading = new TypographyView({ type: 'h2', textContent: 'Account Activation' });
    this.element.appendChild(heading.render());
    this.children.push(heading);

    const emailLabel = new TypographyView({ textContent: 'enter code sent to your email:' });
    this.element.appendChild(emailLabel.render());
    this.children.push(emailLabel);

    const emailValue = new TypographyView({ textContent: this.props.authState?.formData?.email || '' });
    this.element.appendChild(emailValue.render());
    this.children.push(emailValue);

    const form = new FormStyledView({ className: 'activation-form' });
    this.element.appendChild(form.render());
    this.children.push(form);

    const pinInput = document.createElement('input');
    pinInput.type = 'number';
    pinInput.name = 'activationCode';
    pinInput.maxLength = 6;
    pinInput.placeholder = '------';
    pinInput.style.cssText = 'width:100%;padding:0.75rem;border-radius:1rem;background:#fafafa;border:1px solid #dcdcdc;font-size:1.5rem;letter-spacing:0.5rem;text-align:center;';
    this.element.appendChild(pinInput);

    const timer = new CountdownTimerView({ period: 60000, timeUpMessage: 'code has expired, get a new code' });
    this.element.appendChild(timer.render());
    this.children.push(timer);

    const submitBtn = new GradientButtonView({ name: 'submit', onClick: handleSubmit });
    this.element.appendChild(submitBtn.render());
    this.children.push(submitBtn);

    const question = new TypographyView({ textContent: "haven't received a code?" });
    this.element.appendChild(question.render());
    this.children.push(question);

    const resendBtn = new OutlineButtonView({ name: 'resend code', onClick: handleResendCode });
    this.element.appendChild(resendBtn.render());
    this.children.push(resendBtn);
  }
}

export function ActivationForm(props) {
  const instance = new ActivationFormView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ActivationForm;
