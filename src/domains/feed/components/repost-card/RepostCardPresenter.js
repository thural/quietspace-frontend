import { BasePresenter } from '@/core/BasePresenter';
import { TypeUtils } from '@/modules/utils';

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
      if (!props.post.repost || !TypeUtils.isRepost(props.post.repost)) throw new TypeError('object is not repost');
      const data = this.services.repost(props.post.repost);
      const user = this.services.getUser(props.post.repost.userId);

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
