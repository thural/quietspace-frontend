import { BasePresenter } from '@/core/BasePresenter';
import { navigatePath } from '@/modules/router/index.js';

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
      const signedUser = this.services.getSignedUser();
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
      navigatePath('/profile');
    } else {
      this.options.props.handleItemClick(event);
      navigatePath(`/profile/${data.id}`);
    }
  }
}

export default UserQueryItemPresenter;
