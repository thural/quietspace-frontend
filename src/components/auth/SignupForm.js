import { BaseView } from '@/core/BaseView';
import { signupFormService } from '@/services/hook/auth/signupFormService.js';
import { TextInputStyledView } from '../shared/TextInputStyled.js';
import { PassInputView } from '../shared/PassInput.js';
import { FormStyledView } from '../shared/FormStyled.js';
import { GradientButtonView } from '../shared/buttons/GradientButton.js';
import { OutlineButtonView } from '../shared/buttons/OutlineButton.js';
import { TypographyView } from '../shared/Typography.js';
import { ErrorComponentView } from '../shared/errors/ErrorComponent.js';

export class SignupFormView extends BaseView {
  constructor({ setAuthState, authState }) {
    super({ setAuthState, authState });
    this._error = null;
    try {
      this._data = signupFormService(setAuthState, authState);
    } catch (error) {
      this._error = error;
    }
  }

  template() { return `<div class="signup-form" style="display:flex;flex-direction:column;gap:1rem;align-items:center;"></div>`; }

  render() {
    if (this._error) {
      this.element = document.createElement('div');
      const err = new ErrorComponentView({ message: `error on signup form: ${this._error.message}` });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }
    return super.render();
  }

  mountChildren() {
    if (this._error) return;
    const { isLoading, isError, error, formData, handleSubmit, handleChange, handleLoginClick } = this._data;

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
}

export function SignupForm(props) {
  const instance = new SignupFormView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SignupForm;
