import { BasePresenter } from '@/core/BasePresenter';

export class UserAvatarPhotoPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      user: null,
      isLoading: true,
    };
  }

  onInit(props) {
    try {
      const user = this.services.getUser(props.userId);
      this.setState({ user, isLoading: false });
    } catch (error) {
      this.setState({ user: null, isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setUser(nextState.user);
  }
}

export default UserAvatarPhotoPresenter;
