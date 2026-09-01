import { BasePresenter } from '@/core/BasePresenter';
import { replyFormService } from '@/services/hook/feed/replyFormService';

export class CommentReplyFormPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      formData: null,
      error: null,
    };
  }

  onInit(props) {
    try {
      const formData = replyFormService(props.postId, props.parentId, props.toggleView);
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

export default CommentReplyFormPresenter;
