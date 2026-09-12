import { BaseView } from '@/core/BaseView';
import { TextInputStyledView } from '@/components/shared/TextInputStyled.js';
import { PassInputView } from '@/components/shared/PassInput.js';
import { FormStyledView } from '@/components/shared/FormStyled.js';
import { GradientButtonView } from '@/components/shared/buttons/GradientButton.js';
import { OutlineButtonView } from '@/components/shared/buttons/OutlineButton.js';
import { TypographyView } from '@/components/shared/Typography.js';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';

export class SignupFormView extends BaseView {
  constructor({ setAuthState, authState }) {
    super({ setAuthState, authState });
    this._error = null;
    this._formData = null;
  }

  template() { return `<div class="signup-form" style="display:flex;flex-direction:column;gap:1rem;align-items:center;"></div>`; }

  setError(error) {
    if (error) {
      this._error = error;
      if (this.element) {
        this.element.textContent = '';
        const err = new ErrorComponentView({ message: `error on signup form: ${error.message || error}` });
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
    const { formData, handleSubmit, handleChange, handleLoginClick } = this._formData;

    const heading = new TypographyView({ type: 'h2', textContent: 'signup' });
    this.element.appendChild(heading.render());
    this.children.push(heading);

    const form = new FormStyledView({});
    this.element.appendChild(form.render());
    this.children.push(form);

    const inputsWrapper = document.createElement('div');
    inputsWrapper.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

    ['username', 'firstname', 'lastname', 'email'].forEach(name => {
      const input = new TextInputStyledView({ name, value: formData[name], handleChange });
      inputsWrapper.appendChild(input.render());
      this.children.push(input);
    });

    const pass1 = new PassInputView({ name: 'password', value: formData.password, handleChange });
    inputsWrapper.appendChild(pass1.render());
    this.children.push(pass1);

    const pass2 = new PassInputView({ name: 'confirmPassword', value: formData.confirmPassword, handleChange });
    inputsWrapper.appendChild(pass2.render());
    this.children.push(pass2);

    form.element.appendChild(inputsWrapper);

    const submitBtn = new GradientButtonView({ name: 'signup', onClick: handleSubmit });
    this.element.appendChild(submitBtn.render());
    this.children.push(submitBtn);

    const question = new TypographyView({ type: 'h4', textContent: 'already have an account?' });
    this.element.appendChild(question.render());
    this.children.push(question);

    const loginBtn = new OutlineButtonView({ name: 'login', onClick: handleLoginClick });
    this.element.appendChild(loginBtn.render());
    this.children.push(loginBtn);
  }

  render() {
    this.element = document.createElement('div');
    if (this._error) {
      const err = new ErrorComponentView({ message: `error on signup form: ${this._error.message}` });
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

export function SignupForm(props) {
  const instance = new SignupFormView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SignupForm;