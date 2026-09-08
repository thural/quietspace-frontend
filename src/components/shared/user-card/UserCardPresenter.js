import { BasePresenter } from '@/core/BasePresenter';
import { navigatePath } from '@/modules/router/index.js';

export class UserCardPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      user: null,
      isLoading: true,
    };
  }

  onInit(props) {
    try {
      const signedUser = this.services.getSignedUser();
      const user = props.userId ? this.services.getUser(props.userId) : this.services.getUser(signedUser?.id);
      this.setState({ user, isLoading: false });
    } catch (error) {
      this.setState({ user: null, isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setUser(nextState.user, nextState.isLoading);
  }

  onClick() {
    const signedUser = this.services.getSignedUser();
    if (this.options.props?.isIgnoreNavigation) return;
    if (this.options.props?.userId === signedUser?.id) {
      navigatePath('/profile');
    } else {
      navigatePath(`/profile/${this.options.props?.userId}`);
    }
  }
}

export default UserCardPresenter;
