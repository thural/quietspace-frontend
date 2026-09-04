import { BasePresenter } from '@/core/BasePresenter';


/**
 * PostReplyCardPresenter - Handles all business logic for the post reply card.
 * Pure JS object with no DOM access.
 */
export class PostReplyCardPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      user: null,
      comment: null,
      isLoading: true,
      error: null,
    };
  }

  onInit(props) {
    this._loadData(props);
  }

  async _loadData(props) {
    try {
      if (!props.userId) throw new Error('userId is undefined');
      if (!props.post) throw new Error('post is undefined');

      this.setState({ isLoading: true, error: null });

      const [user, comment] = await Promise.all([
        this.services.getUser(props.userId),
        this.services.getComment(props.userId, props.post.id),
      ]);

      const isLoading = !user || !comment;
      this.setState({ user, comment, isLoading, error: null });
    } catch (error) {
      this.setState({ user: null, comment: null, isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setUser(nextState.user);
    this.view.setComment(nextState.comment);
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
  }

  get user() {
    return this.state.user;
  }

  get comment() {
    return this.state.comment;
  }

  get isLoading() {
    return this.state.isLoading;
  }
}

export default PostReplyCardPresenter;
