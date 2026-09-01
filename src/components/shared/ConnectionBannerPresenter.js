import { BasePresenter } from '@/core/BasePresenter';
import { on, EVENT, createScopedEmitter } from '@/core/EventBus';

export class ConnectionBannerPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this._status = 'connected';
    this._message = null;
    this._scoped = null;
    this.state = {
      status: 'connected',
      message: null,
    };
  }

  onInit() {
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.STOMP_CONNECTED, () => this._setStatus('connected'));
    this._scoped.on(EVENT.STOMP_DISCONNECTED, (e) => this._setStatus('disconnected', e.detail?.reason));
    this._scoped.on(EVENT.STOMP_RECONNECTING, (e) => this._setStatus('reconnecting', `Retrying in ${e.detail.delay}ms (attempt ${e.detail.attempt})`));
    this._scoped.on(EVENT.USER_LOGOUT, () => this._setStatus('disconnected', 'Signed out'));
    this.setState({ status: 'connected', message: null });
  }

  onStateChange(_prevState, nextState) {
    this.view.setStatus(nextState.status, nextState.message);
  }

  _setStatus(status, message) {
    this._status = status;
    this._message = message;
    this.setState({ status, message });
  }

  destroy() {
    if (this._scoped) {
      this._scoped.destroy();
    }
    super.destroy();
  }
}

export default ConnectionBannerPresenter;
