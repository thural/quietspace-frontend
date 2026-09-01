import { BasePresenter } from '@/core/BasePresenter';
import { getUserById } from '@/services/data/useUserData.js';
import { formatPhotoData } from '@/utils/dataUtils.js';
import { toUpperFirstChar } from '@/utils/stringUtils.js';
import { UserAvatarView } from './UserAvatar.js';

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
      const user = getUserById(props.userId);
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
