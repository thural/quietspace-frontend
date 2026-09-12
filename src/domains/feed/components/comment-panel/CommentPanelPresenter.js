import { BasePresenter } from '@/core/BasePresenter';
import { EVENT, createScopedEmitter } from '@/core/EventBus';

/**
 * CommentPanelPresenter - Handles all business logic for the comment panel.
 * Pure JS object with no DOM access.
 *
 * Implements unidirectional flow: derives state from L1 Global State via services.
 */
export class CommentPanelPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      comments: null,
      error: null,
      postId: options.props?.postId,
    };
    this._scoped = null;
  }

  onInit(props) {
    const { postId } = props;
    this.state.postId = postId;

    this._loadComments(postId);
    this._subscribeToEvents(postId);
  }

  async _loadComments(postId) {
    // Delegate validation to L2 Validation Service
    const validation = this.services.validation?.validateRequired(postId, 'postId');
    if (validation && !validation.valid) {
      console.warn(`[CommentPanelPresenter] Validation failed:`, validation.errors[0]);
      return;
    }

    // Derive state from L1 Global State via L2 service
    // This enforces unidirectional flow: Presenter reads from L1, never holds isolated copies
    try {
      const result = await this.services.comments.getCommentsByPostId(postId);
      if (result.success) {
        this._stateSources['comments'] = 'store';
        this.setState({ comments: result.data, error: null });
      } else {
        this._stateSources['comments'] = 'store-fallback';
        this.setState({ comments: null, error: result.error });
      }
    } catch (error) {
      console.warn(`[CommentPanelPresenter] Failed to derive comments from store:`, error);
      this._stateSources['comments'] = 'store-fallback';
      this.setState({ comments: null, error: error.message });
    }
  }

  _subscribeToEvents(postId) {
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.COMMENT_CREATED, (e) => {
      if (e.detail.postId === postId) this.refresh();
    });
    this._scoped.on(EVENT.COMMENT_DELETED, (e) => {
      if (e.detail?.postId === postId) this.refresh();
    });
    this.autoDispose(() => this._scoped.destroy());
  }

  onStateChange(_prevState, nextState) {
    this.view.setComments(nextState.comments);
    this.view.setError(nextState.error);
  }

  refresh() {
    this._loadComments(this.state.postId);
    this.view.refresh();
  }

  get comments() {
    return this.state.comments;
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

export default CommentPanelPresenter;
