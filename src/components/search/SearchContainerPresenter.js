import { BasePresenter } from '@/core/BasePresenter';
import { createSearch } from '@/services/hook/search/searchService.js';

export class SearchContainerPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      searchMethods: null,
      error: null,
      isLoading: true,
    };
  }

  onInit() {
    try {
      const searchMethods = createSearch();
      this.setState({ searchMethods, isLoading: false, error: null });
    } catch (error) {
      this.setState({ searchMethods: null, isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
    if (!nextState.isLoading && !nextState.error) {
      this.view.setSearchMethods(nextState.searchMethods);
    }
  }
}

export default SearchContainerPresenter;
