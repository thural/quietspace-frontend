import { BasePresenter } from '@/core/BasePresenter';
import notificationService from '@/services/hook/navbar/notificationService.js';
import { createNotificationBadge } from '@/components/shared/NotificationBadge.js';
import { EVENT, createScopedEmitter } from '@/core/EventBus';

export class NavbarPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this._badge = null;
    this._scoped = null;
    this.state = {
      isError: false,
      isAuthenticated: false,
    };
  }

  onInit(props) {
    try {
      this._data = notificationService();
      this._badge = createNotificationBadge();
      this._scoped = createScopedEmitter();
      this._scoped.on(EVENT.USER_LOGIN, () => this._setAuthenticated(true));
      this._scoped.on(EVENT.USER_LOGOUT, () => this._setAuthenticated(false));
      this.setState({ isError: false, isAuthenticated: props.isAuthenticated || false });
    } catch (error) {
      this.setState({ isError: true, isAuthenticated: props.isAuthenticated || false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setAuthenticated(nextState.isAuthenticated);
  }

  _setAuthenticated(isAuthenticated) {
    this.setState({ isAuthenticated });
  }

  getBadge() {
    return this._badge;
  }

  destroy() {
    if (this._badge) {
      this._badge.destroy();
    }
    if (this._scoped) {
      this._scoped.destroy();
    }
    super.destroy();
  }
}

export default NavbarPresenter;
