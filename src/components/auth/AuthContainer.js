import { BaseView } from '@/core/BaseView';
import { AuthPages } from '@/constants/domainTypes';


export class AuthContainerView extends BaseView {
  constructor({ createLoginForm = null, createSignupForm = null, createActivationForm = null, createTypography = null } = {}) {
    super({ createLoginForm, createSignupForm, createActivationForm, createTypography });
    this._authState = { page: AuthPages.LOGIN, formData: { email: '', password: '' } };
    this._currentForm = null;
    this._formFactories = {
      [AuthPages.LOGIN]: createLoginForm,
      [AuthPages.SIGNUP]: createSignupForm,
      [AuthPages.ACTIVATION]: createActivationForm,
    };
  }

  template() {
    return `<div class="auth-container" style="display:flex;flex-direction:column;align-items:center;gap:2rem;padding:2rem;">
      <div class="greeting-text" style="text-align:center;margin-bottom:1rem;"></div>
      <div class="form-container" style="width:100%;max-width:400px;"></div>
    </div>`;
  }

  mountChildren() {
    const greeting = this.$('.greeting-text');

    if (this.props.createTypography) {
      const h1 = this.props.createTypography({ type: 'h1', textContent: 'QuietSpace', style: { fontSize: '4rem' } });
      h1.mount(greeting);
      this.children.push(h1);

      const sub1 = this.props.createTypography({ textContent: 'social media without distraction', style: { fontSize: '1.5rem' } });
      sub1.mount(greeting);
      this.children.push(sub1);

      const sub2 = this.props.createTypography({ textContent: 'where free speech and privacy is the priority' });
      sub2.mount(greeting);
      this.children.push(sub2);
    }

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

    const factory = this._formFactories[this._authState.page];
    if (factory) {
      this._currentForm = factory((s) => this._setAuthState(s), this._authState);
    }

    if (this._currentForm) {
      this._currentForm.mount(formContainer);
      this.children.push(this._currentForm);
    }
  }
}

export function AuthContainer(props) {
  const instance = new AuthContainerView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default AuthContainer;
