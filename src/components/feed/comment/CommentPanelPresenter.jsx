import { BasePresenter } from '@/core/BasePresenter';
import { feedService } from '@/services/hook/feed/feedService';

/**
 * CommentPanelPresenter - Handles all business logic for the comment panel.
 * JSX-based version using surgical DOM updates via view.nodes.* pointers.
 */
export class CommentPanelPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this._comments = null;
    this.state = {
      error: null,
    };
  }

  onInit(props) {
    this._initData(props._comments, props._error);
    this._subscribeToEvents();
  }

  _initData(_comments, _error) {
    this._comments = _comments;
    this.state = { error: _error || null };
    this._updateViewFromData();
  }

  _subscribeToEvents() {
    // Subscribe to comment-related events
    // this.autoDispose(on(EVENT.COMMENT_CREATED, (e) => { ... }));
  }

  _updateViewFromData() {
    if (!this._comments) return;

    const spinner = this.getNode('spinner');
    const loadingMore = this.getNode('loadingMore');

    if (spinner) spinner.style.display = this._comments.isLoading ? 'block' : 'none';
    if (loadingMore) loadingMore.style.display = 'block';
  }

  _renderError(error) {
    // Error handled via _data.error
  }

  onStateChange(_prevState, nextState) {
    if (nextState.error !== _prevState.error) {
      this.state = { error: nextState.error };
      this._renderError(nextState.error);
    }
  }

  destroy() {
    super.destroy();
  }

  get comments() {
    return this._comments;
  }
}

export default CommentPanelPresenter;