import { BasePresenter } from '@/core/BasePresenter';
import { feedService } from '@/services/hook/feed/feedService';

/**
 * FeedContainerPresenter - Handles all business logic for the feed container.
 * JSX-based version using surgical DOM updates via view.nodes.* pointers.
 * 
 * Surgical update pattern:
 * - view.nodes.spinner - loading spinner element
 * - view.nodes.divider - divider element
 * - view.nodes.post_* - post summary elements
 * - view.nodes.toggleSection - toggle section
 * - view.nodes.scrollContainer - scroll container
 * - view.nodes.loadingMore - loading more indicator
 */
export class FeedContainerPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this._data = null;
    this.state = {
      error: null,
    };
  }

  onInit(props) {
    const { _error, _data } = props;
    this._data = _data;
    this._initData(_data, _error);
    this._subscribeToEvents();
  }

  _initData(_data, _error) {
    this._data = _data;
    this.state = { error: _error || null };
    this._updateViewFromData();
  }

  _subscribeToEvents() {
    // Subscribe to real-time feed updates via EventBus
    // this.autoDispose(on(EVENT.FEED_UPDATED, (e) => { ... }));
  }

  _updateViewFromData() {
    if (!this._data) return;

    const spinner = this.getNode('spinner');
    const divider = this.getNode('divider');
    const loadingMore = this.getNode('loadingMore');

    if (spinner) spinner.style.display = this._data.isLoading ? 'block' : 'none';
    if (divider) divider.style.display = 'block';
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

  get data() {
    return this._data;
  }
}

export default FeedContainerPresenter;