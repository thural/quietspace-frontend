import { BasePresenter } from '@/core/BasePresenter';
import { assertIsNotNullish } from '@/utils/assertions.js';
import batchShareFormService from '@/services/hook/chat/batchShareFormService.js';
import { createSearch } from '@/services/hook/search/searchService.js';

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
      assertIsNotNullish({ postId: props.postId });
      const searchData = createSearch();
      const formData = batchShareFormService(props.postId);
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
