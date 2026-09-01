import { BasePresenter } from '@/core/BasePresenter';
import { getLatestComment as useGetLatestComment } from '@/services/data/useCommentData';
import { getUserById as useGetUserById } from '@/services/data/useUserData';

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

  _loadData(props) {
    try {
      if (!props.userId) throw new Error('userId is undefined');
      if (!props.post) throw new Error('post is undefined');

      const userData = useGetUserById(props.userId);
      const commentData = useGetLatestComment(props.userId, props.post.id);

      if (userData.isError) throw userData.error;
      if (commentData.isError) throw commentData.error;

      const { data: user, isLoading: isUserLoading } = userData;
      const { data: comment, isLoading: isCommentLoading } = commentData;

      const isLoading = isCommentLoading || isUserLoading || !user || !comment;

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
