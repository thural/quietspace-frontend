import { BaseView } from '@/core/BaseView';

/**
 * ConnectionBannerView - Global connection-status banner (dumb view)
 * All business logic handled by ConnectionBannerPresenter.
 */
export class ConnectionBannerView extends BaseView {
  constructor() {
    super();
    this._status = 'connected';
    this._message = null;
  }

  template() {
    return `<div class="connection-banner" data-status="${this._status}"></div>`;
  }

  setStatus(status, message) {
    this._status = status;
    this._message = message;
    this._applyVisual();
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
