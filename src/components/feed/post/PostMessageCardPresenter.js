import { BasePresenter } from '@/core/BasePresenter';
import { getPostByIdFn as useGetPostById } from '@/services/data/usePostData';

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

  _loadPost(postId) {
    try {
      const { data: post, isLoading, isError, error } = useGetPostById(postId);
      this.setState({ post, isLoading, isError, error });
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
