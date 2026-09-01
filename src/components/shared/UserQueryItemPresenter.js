import { BasePresenter } from '@/core/BasePresenter';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import { emit, EVENT } from '@/core/EventBus';

export class UserQueryItemPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      data: null,
      signedUser: null,
      isLoading: true,
    };
  }

  onInit(props) {
    try {
      const signedUser = getSignedUser();
      if (!signedUser) throw new Error('signedUser is undefined');
      this.setState({ data: props.data, signedUser, isLoading: false });
    } catch (error) {
      this.setState({ isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    if (!nextState.isLoading && !nextState.error) {
      this.view.setData(nextState.data, nextState.signedUser);
    }
  }

  onClick(event) {
    const signedUser = this.state.signedUser;
    const data = this.state.data;
    if (!data || !this.options.props?.handleItemClick) return;

    if (data.id === signedUser?.id) {
      window.history.pushState({}, '', '/profile');
      emit(EVENT.ROUTE_NAVIGATE, '/profile');
    } else {
      this.options.props.handleItemClick(event);
      window.history.pushState({}, '', `/profile/${data.id}`);
      emit(EVENT.ROUTE_NAVIGATE, `/profile/${data.id}`);
    }
  }
}

export default UserQueryItemPresenter;
