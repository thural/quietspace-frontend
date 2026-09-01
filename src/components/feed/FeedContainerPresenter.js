import { BasePresenter } from '@/core/BasePresenter';
import { feedService } from '@/services/hook/feed/feedService';
import { EVENT, createScopedEmitter } from '@/core/EventBus';

/**
 * FeedContainerPresenter - Handles all business logic for the feed container.
 * Pure JS object with no DOM access.
 */
export class FeedContainerPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      data: null,
      error: null,
    };
    this._scoped = null;
  }

  onInit() {
    this._loadData();
    this._subscribeToEvents();
  }

  _loadData() {
    try {
      const data = feedService();
      this.setState({ data, error: null });
    } catch (error) {
      this.setState({ data: null, error });
    }
  }

  _subscribeToEvents() {
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.POST_CREATED, (e) => {
      if (e.detail?.source === 'other') this.refresh();
    });
    this._scoped.on(EVENT.POST_DELETED, () => this.refresh());
    this.autoDispose(() => this._scoped.destroy());
  }

  onStateChange(_prevState, nextState) {
    this.view.setData(nextState.data);
    this.view.setError(nextState.error);
  }

  refresh() {
    this._loadData();
    this.view.refresh();
  }

  get data() {
    return this.state.data;
  }

  get error() {
    return this.state.error;
  }

  destroy() {
    if (this._scoped) {
      this._scoped.destroy();
    }
    super.destroy();
  }
}

export default FeedContainerPresenter;
