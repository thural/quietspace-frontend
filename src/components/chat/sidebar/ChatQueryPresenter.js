import { BasePresenter } from '@/core/BasePresenter';
import chatQueryService from '@/services/hook/chat/chatQueryService.js';
import { createSearch } from '@/services/hook/search/searchService.js';
import { assertIsNotNullish } from '@/utils/assertions.js';

export class ChatQueryPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this._focused = false;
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
      const formData = chatQueryService();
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

  onInputChange(value) {
    if (this.state.searchData) {
      this.state.searchData.handleInputChange(value, () => this._setFocused(true));
    }
  }

  onBlur(event) {
    if (this._resultListRef?.current && this._resultListRef.current.contains(event.relatedTarget)) return;
    this._setFocused(false);
  }

  onKeyDown(event) {
    if (event.key === 'Escape') {
      this._setFocused(false);
    }
  }

  onFocusIn() {
    this._setFocused(true);
  }

  onFocusOut(event) {
    if (this._resultListRef?.current && this._resultListRef.current.contains(event.relatedTarget)) return;
    this._setFocused(false);
  }

  _setFocused(focused) {
    this._focused = focused;
    this.view.updateResultContainer();
  }

  isFocused() {
    return this._focused;
  }

  getResultListRef() {
    return this._resultListRef;
  }

  setResultListRef(ref) {
    this._resultListRef = ref;
  }
}

export default ChatQueryPresenter;
