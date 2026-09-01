import { BasePresenter } from '@/core/BasePresenter';
import { toggleFollow } from '@/services/data/useUserData.js';

export class FollowTogglePresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      user: null,
      isLoading: true,
    };
  }

  onInit(props) {
    if (props.user) {
      this.setState({ user: props.user, isLoading: false });
    } else {
      this.setState({ isLoading: false });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setUser(nextState.user);
  }

  onToggleFollow() {
    if (this.state.user) {
      toggleFollow(this.state.user.id);
    }
  }

  getFollowStatus() {
    return this.state.user?.isFollowing ? 'unfollow' : 'follow';
  }
}

export default FollowTogglePresenter;
