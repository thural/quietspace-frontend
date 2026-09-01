import { BasePresenter } from '@/core/BasePresenter';
import { on, EVENT, createScopedEmitter } from '@/core/EventBus';

export class NotificationBadgePresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this._count = 0;
    this._scoped = null;
    this.state = {
      count: 0,
    };
  }

  onInit() {
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.NOTIFICATION_RECEIVED, () => {
      this._count++;
      this.setState({ count: this._count });
    });
    this._scoped.on(EVENT.NOTIFICATION_READ, () => {
      if (this._count > 0) this._count--;
      this.setState({ count: this._count });
    });
    this._scoped.on(EVENT.USER_LOGOUT, () => {
      this._count = 0;
      this.setState({ count: this._count });
    });
    this.setState({ count: 0 });
  }

  onStateChange(_prevState, nextState) {
    this.view.setCount(nextState.count);
  }

  destroy() {
    if (this._scoped) {
      this._scoped.destroy();
    }
    super.destroy();
  }
}

export default NotificationBadgePresenter;
