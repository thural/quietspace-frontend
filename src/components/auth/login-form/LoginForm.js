import { BaseView } from '@/core/BaseView';
import { TextInputStyledView } from '@/components/shared/TextInputStyled.js';
import { PassInputView } from '@/components/shared/PassInput.js';
import { FormStyledView } from '@/components/shared/FormStyled.js';
import { GradientButtonView } from '@/components/shared/buttons/GradientButton.js';
import { OutlineButtonView } from '@/components/shared/buttons/OutlineButton.js';
import { TypographyView } from '@/components/shared/Typography.js';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';

export class LoginFormView extends BaseView {
  constructor({ setAuthState, authState }) {
    super({ setAuthState, authState });
    this._error = null;
    this._formData = null;
  }

  template() { return `<div class="login-form" style="display:flex;flex-direction:column;gap:1rem;align-items:center;"></div>`; }

  setError(error) {
    if (error) {
      this._error = error;
      if (this.element) {
        this.element.textContent = '';
        const err = new ErrorComponentView({ message: `error on login form: ${error.message || error}` });
        this.element.appendChild(err.render());
        this.children.push(err);
      }
    }
  }

  setFormData(formData) {
    this._formData = formData;
    if (this.element) {
      this._renderContent();
    }
  }

  _renderContent() {
    if (!this._formData) return;
    const { formData, handleLoginForm, handleFormChange, handleSignupBtn } = this._formData;

    const heading = new TypographyView({ type: 'h2', textContent: 'login' });
    this.element.appendChild(heading.render());
    this.children.push(heading);

    const form = new FormStyledView({});
    this.element.appendChild(form.render());
    this.children.push(form);

    const inputsWrapper = document.createElement('div');
    inputsWrapper.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

    const emailInput = new TextInputStyledView({ name: 'email', placeholder: 'username or email', value: formData.email, handleChange: handleFormChange });
    inputsWrapper.appendChild(emailInput.render());
    this.children.push(emailInput);

    const passInput = new PassInputView({ name: 'password', value: formData.password, handleChange: handleFormChange });
    inputsWrapper.appendChild(passInput.render());
    this.children.push(passInput);

    form.element.appendChild(inputsWrapper);

    const loginBtn = new GradientButtonView({ name: 'login', onClick: handleLoginForm });
    this.element.appendChild(loginBtn.render());
    this.children.push(loginBtn);

    const question = new TypographyView({ type: 'h4', textContent: "don't have an account?" });
    this.element.appendChild(question.render());
    this.children.push(question);

    const signupBtn = new OutlineButtonView({ name: 'signup', onClick: handleSignupBtn });
    this.element.appendChild(signupBtn.render());
    this.children.push(signupBtn);
  }

  render() {
    this.element = document.createElement('div');
    if (this._error) {
      const err = new ErrorComponentView({ message: `error on login form: ${this._error.message}` });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }
    this.mountChildren();
    this.bindEvents();
    return this.element;
  }

  bindEvents() {}
}

export function LoginForm(props) {
  const instance = new LoginFormView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default LoginForm;