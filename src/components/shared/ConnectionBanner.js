import { BaseView } from '@/core/BaseView';
import { on, EVENT, createScopedEmitter } from '@/core/EventBus';

/**
 * ConnectionBannerView - Global connection-status banner driven entirely by
 * EventBus subscriptions. No view or service needs to know about it; it reacts
 * to STOMP lifecycle and auth events on its own.
 */
export class ConnectionBannerView extends BaseView {
  constructor() {
    super();
    this._status = 'connected';
    this._message = null;
    this._retryDelay = 0;

    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.STOMP_CONNECTED, () => this._setStatus('connected'));
    this._scoped.on(EVENT.STOMP_DISCONNECTED, (e) => this._setStatus('disconnected', e.detail?.reason));
    this._scoped.on(EVENT.STOMP_RECONNECTING, (e) => this._setStatus('reconnecting', `Retrying in ${e.detail.delay}ms (attempt ${e.detail.attempt})`));
    this._scoped.on(EVENT.USER_LOGOUT, () => this._setStatus('disconnected', 'Signed out'));
    this.autoDispose(() => this._scoped.destroy());
  }

  template() {
    return `<div class="connection-banner" data-status="${this._status}"></div>`;
  }

  mountChildren() {
    this._applyVisual();
  }

  _applyVisual() {
    if (!this.element) return;
    this.element.className = `connection-banner connection-banner--${this._status}`;
    this.element.textContent = this._message ?? `Connection: ${this._status}`;
    this.element.style.cssText = this._status === 'connected'
      ? 'display:none;'
      : 'position:fixed;top:0;left:0;right:0;background:#f59e0b;color:#000;padding:0.5rem;text-align:center;z-index:9999;';
  }

  _setStatus(status, message) {
    this._status = status;
    this._message = message;
    this._applyVisual();
  }
}

/**
 * Mount helper for App. Returns a controller with mount/destroy.
 */
export function createConnectionBanner() {
  const instance = new ConnectionBannerView();
  return {
    mount(container) {
      instance.element = instance.render();
      container.appendChild(instance.element);
      return instance.element;
    },
    destroy() { instance.destroy(); }
  };
}

export default ConnectionBannerView;
