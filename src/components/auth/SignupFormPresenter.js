import { BasePresenter } from '@/core/BasePresenter';
import { signupFormService } from '@/services/hook/auth/signupFormService.js';

export class SignupFormPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      formData: null,
      error: null,
    };
  }

  onInit(props) {
    try {
      const formData = signupFormService(props.setAuthState, props.authState);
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

export default SignupFormPresenter;
