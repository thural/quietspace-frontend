import { BasePresenter } from '@/core/BasePresenter';
import { loginFormService } from '@/services/hook/auth/loginFormService.js';

export class LoginFormPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      formData: null,
      error: null,
    };
  }

  onInit(props) {
    try {
      const formData = loginFormService({ setAuthState: props.setAuthState, authState: props.authState });
      this.setState({ formData, error: null });
    } catch (error) {
      this.setState({ formData: null, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setError(nextState.error);
    if (nextState.formData && !nextState.error) {
      this.view.setFormData(nextState.formData);
    }
  }
}

export default LoginFormPresenter;
