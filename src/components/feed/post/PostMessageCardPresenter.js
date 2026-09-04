import { BasePresenter } from '@/core/BasePresenter';


/**
 * PostMessageCardPresenter - Handles all business logic for the post message card.
 * Pure JS object with no DOM access.
 */
export class PostMessageCardPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      post: null,
      isLoading: true,
      isError: false,
      error: null,
    };
  }

  onInit(props) {
    this._loadPost(props.postId);
  }

  async _loadPost(postId) {
    try {
      this.setState({ isLoading: true, isError: false, error: null });
      const post = await this.services.getPost(postId);
      this.setState({ post, isLoading: false });
    } catch (error) {
      this.setState({ post: null, isLoading: false, isError: true, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setPost(nextState.post);
    this.view.setLoading(nextState.isLoading);
    this.view.setErrorState(nextState.isError);
    this.view.setErrorMessage(nextState.error?.message);
  }

  get post() {
    return this.state.post;
  }

  get isLoading() {
    return this.state.isLoading;
  }

  get isError() {
    return this.state.isError;
  }
}

export default PostMessageCardPresenter;
