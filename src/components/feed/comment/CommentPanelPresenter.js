import { BasePresenter } from '@/core/BasePresenter';
import { getComments as useGetComments } from '@/services/data/useCommentData';
import { EVENT, createScopedEmitter } from '@/core/EventBus';

/**
 * CommentPanelPresenter - Handles all business logic for the comment panel.
 * Pure JS object with no DOM access.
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

  _loadComments(postId) {
    if (postId === undefined) return;

    try {
      const comments = useGetComments(postId);
      this.setState({ comments, error: null });
    } catch (error) {
      this.setState({ comments: null, error });
    }
  }

  _subscribeToEvents(postId) {
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.COMMENT_CREATED, (e) => {
      if (e.detail.postId === postId) this.refresh();
    });
    this._scoped.on(EVENT.COMMENT_DELETED, () => this.refresh());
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
