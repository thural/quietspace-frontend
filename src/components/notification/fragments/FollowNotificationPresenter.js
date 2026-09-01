import { BasePresenter } from '@/core/BasePresenter';
import { getUserById } from '@/services/data/useUserData.js';
import { emit, EVENT } from '@/core/EventBus.js';

/**
 * FollowNotificationPresenter - Handles all business logic for the follow notification.
 * Pure JS object with no DOM access.
 */
export class FollowNotificationPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      user: null,
      isLoading: true,
      error: null,
    };
  }

  onInit(props) {
    this._loadUser(props.notification.actorId);
  }

  async _loadUser(actorId) {
    try {
      const user = await getUserById(actorId);
      this.setState({ user, isLoading: false, error: null });
    } catch (error) {
      this.setState({ user: null, isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setUser(nextState.user);
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
  }

  handleProfileClick(event) {
    event.preventDefault();
    const actorId = this.state.user?.id;
    if (actorId) {
      emit(EVENT.ROUTE_NAVIGATE, `/profile/${actorId}`);
    }
  }

  get user() {
    return this.state.user;
  }

  get isLoading() {
    return this.state.isLoading;
  }
}

export default FollowNotificationPresenter;
