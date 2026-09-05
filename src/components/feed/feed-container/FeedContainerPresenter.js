import { BasePresenter } from '@/core/BasePresenter';
import { EVENT, createScopedEmitter } from '@/core/EventBus';

/**
 * FeedContainerPresenter - Handles all business logic for the feed container.
 * Pure JS object with no DOM access.
 *
 * Implements unidirectional flow: derives state from L1 Global State via services.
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
    // Derive state from L1 Global State via L2 service
    // This enforces unidirectional flow: Presenter reads from L1, never holds isolated copies
    this.deriveFromStore(
      'data',
      () => this.services.feed(),
      null
    );

    // Clear error on successful load
    if (this.state.data !== null) {
      this.setState({ error: null });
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
