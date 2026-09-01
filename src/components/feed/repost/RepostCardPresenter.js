import { BasePresenter } from '@/core/BasePresenter';
import { getUserById as useGetUserById } from '@/services/data/useUserData';
import { repostService } from '@/services/hook/feed/repostService';
import { isRepost } from '@/utils/typeUtils';

export class RepostCardPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      user: null,
      userData: null,
      isLoading: true,
      error: null,
    };
  }

  onInit(props) {
    try {
      if (!props.post.repost || !isRepost(props.post.repost)) throw new TypeError('object is not repost');
      const data = repostService(props.post.repost);
      const user = useGetUserById(props.post.repost.userId);

      this.setState({ user, userData: data, isLoading: false, error: null });
    } catch (error) {
      this.setState({ user: null, userData: null, isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
    if (!nextState.isLoading && !nextState.error) {
      this.view.setRepostData(nextState.user, nextState.userData, nextState.post);
    }
  }
}

export default RepostCardPresenter;
