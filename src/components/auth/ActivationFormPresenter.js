import { BasePresenter } from '@/core/BasePresenter';
import { activationFormService } from '@/services/hook/auth/activationFormService.js';

export class ActivationFormPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      formData: null,
      error: null,
    };
  }

  onInit(props) {
    try {
      const formData = activationFormService({ setAuthState: props.setAuthState, authState: props.authState });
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

export default ActivationFormPresenter;
