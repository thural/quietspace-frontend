import { BasePresenter } from '@/core/BasePresenter';
import { AssertionUtils } from '@/modules/utils/assertion';

export class BatchSendFormPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      formData: null,
      searchData: null,
      error: null,
      isLoading: true,
    };
  }

  onInit(props) {
    try {
      AssertionUtils.assertIsNotNullish({ postId: props.postId });
      const searchData = this.services.createSearch();
      const formData = this.services.batchShareForm(props.postId);
      this.setState({ formData, searchData, isLoading: false, error: null });
    } catch (error) {
      this.setState({ isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
    if (!nextState.isLoading && !nextState.error) {
      this.view.setFormData(nextState.formData, nextState.searchData);
    }
  }
}

export default BatchSendFormPresenter;
