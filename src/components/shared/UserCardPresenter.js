import { BasePresenter } from '@/core/BasePresenter';
import { getUserById } from '@/services/data/useUserData.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import { emit, EVENT } from '@/core/EventBus';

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
      const signedUser = getSignedUser();
      const user = props.userId ? getUserById(props.userId) : getUserById(signedUser?.id);
      this.setState({ user, isLoading: false });
    } catch (error) {
      this.setState({ user: null, isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setUser(nextState.user, nextState.isLoading);
  }

  onClick() {
    const signedUser = getSignedUser();
    if (this.options.props?.isIgnoreNavigation) return;
    if (this.options.props?.userId === signedUser?.id) {
      window.history.pushState({}, '', '/profile');
      emit(EVENT.ROUTE_NAVIGATE, '/profile');
    } else {
      window.history.pushState({}, '', `/profile/${this.options.props?.userId}`);
      emit(EVENT.ROUTE_NAVIGATE, `/profile/${this.options.props?.userId}`);
    }
  }
}

export default UserCardPresenter;
