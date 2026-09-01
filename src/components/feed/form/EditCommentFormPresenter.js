import { BasePresenter } from '@/core/BasePresenter';
import { editCommentFormService } from '@/services/hook/feed/editCommentFormService';

export class EditCommentFormPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      formData: null,
      error: null,
      isLoading: true,
    };
  }

  onInit(props) {
    try {
      const formData = editCommentFormService(props.postId);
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
}

export default EditCommentFormPresenter;
