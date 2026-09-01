import { BasePresenter } from '@/core/BasePresenter';
import { createPostFormService } from '@/services/hook/feed/createPostFormService';
import { EVENT, emit } from '@/core/EventBus';

export class CreatePostFormPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      formData: null,
      error: null,
      isLoading: true,
    };
  }

  onInit() {
    try {
      const formData = createPostFormService();
      this.setState({ formData, isLoading: false, error: null });
    } catch (error) {
      this.setState({ isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
    if (!nextState.isLoading && !nextState.error) {
      this.view.setFormData(nextState.formData);
    }
  }

  onClose() {
    emit(EVENT.FORM_CLOSED, { formType: 'createPost' });
  }

  onTogglePoll() {
    this.state.formData.togglePoll();
  }
}

export default CreatePostFormPresenter;
