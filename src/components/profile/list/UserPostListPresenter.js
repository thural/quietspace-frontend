import { BasePresenter } from '@/core/BasePresenter';

export class UserPostListPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      posts: null,
      isLoading: true,
      error: null,
    };
  }

  onInit(props) {
    const fetchFn = props.isRepliedPosts
      ? this.services.getRepliedPostsByUserId
      : props.isSavedPosts
        ? this.services.getSavedPostsByUserId
        : this.services.getPostsByUserId;

    fetchFn(props.userId).then((data) => {
      this.setState({ posts: data, isLoading: false, error: null });
    }).catch((error) => {
      this.setState({ isLoading: false, error });
    });
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
    if (!nextState.isLoading && !nextState.error) {
      this.view.setPosts(nextState.posts);
    }
  }
}

export default UserPostListPresenter;
