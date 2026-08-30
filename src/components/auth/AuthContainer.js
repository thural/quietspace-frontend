import { BaseView } from '@/core/BaseView';
import { TypographyView } from '../shared/Typography.js';
import { LoginFormView } from './LoginForm.js';
import { SignupFormView } from './SignupForm.js';
import { ActivationFormView } from './ActivationForm.js';

const AuthPages = { LOGIN: 'LOGIN', SIGNUP: 'SIGNUP', ACTIVATION: 'ACTIVATION' };

export class AuthContainerView extends BaseView {
  constructor() {
    super();
    this._authState = { page: AuthPages.LOGIN, formData: { email: '', password: '' } };
    this._currentForm = null;
  }

  template() {
    return `<div class="auth-container" style="display:flex;flex-direction:column;align-items:center;gap:2rem;padding:2rem;">
      <div class="greeting-text" style="text-align:center;margin-bottom:1rem;"></div>
      <div class="form-container" style="width:100%;max-width:400px;"></div>
    </div>`;
  }

  mountChildren() {
    const greeting = this.$('.greeting-text');
    const h1 = new TypographyView({ type: 'h1', textContent: 'QuietSpace', style: { fontSize: '4rem' } });
    greeting.appendChild(h1.render());
    this.children.push(h1);

    const sub1 = new TypographyView({ textContent: 'social media without distraction', style: { fontSize: '1.5rem' } });
    greeting.appendChild(sub1.render());
    this.children.push(sub1);

    const sub2 = new TypographyView({ textContent: 'where free speech and privacy is the priority' });
    greeting.appendChild(sub2.render());
    this.children.push(sub2);

    this._renderForm();
  }

  _setAuthState(newState) {
    this._authState = typeof newState === 'function' ? newState(this._authState) : { ...this._authState, ...newState };
    this._renderForm();
  }

  _renderForm() {
    if (this._currentForm) {
      this._currentForm.destroy();
      this._currentForm = null;
    }

    const formContainer = this.$('.form-container');
    if (!formContainer) return;
    formContainer.textContent = '';

    if (this._authState.page === AuthPages.SIGNUP) {
      this._currentForm = new SignupFormView({ setAuthState: (s) => this._setAuthState(s), authState: this._authState });
    } else if (this._authState.page === AuthPages.LOGIN) {
      this._currentForm = new LoginFormView({ setAuthState: (s) => this._setAuthState(s), authState: this._authState });
    } else if (this._authState.page === AuthPages.ACTIVATION) {
      this._currentForm = new ActivationFormView({ setAuthState: (s) => this._setAuthState(s), authState: this._authState });
    }

    if (this._currentForm) {
      formContainer.appendChild(this._currentForm.render());
      this.children.push(this._currentForm);
    }
  }
}

export function AuthContainer() {
  const instance = new AuthContainerView();
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default AuthContainer;
