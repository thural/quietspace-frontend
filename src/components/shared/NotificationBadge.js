import { BaseView } from '@/core/BaseView';
import { on, EVENT, createScopedEmitter } from '@/core/EventBus';

/**
 * NotificationBadgeView - Unread-notification count badge driven entirely by
 * EventBus subscriptions. Increments on NOTIFICATION_RECEIVED, decrements on
 * NOTIFICATION_READ, and resets on USER_LOGOUT.
 */
export class NotificationBadgeView extends BaseView {
  constructor() {
    super();
    this._count = 0;
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.NOTIFICATION_RECEIVED, () => {
      this._count++;
      this._render();
    });
    this._scoped.on(EVENT.NOTIFICATION_READ, () => {
      if (this._count > 0) this._count--;
      this._render();
    });
    this._scoped.on(EVENT.USER_LOGOUT, () => {
      this._count = 0;
      this._render();
    });
    this.autoDispose(() => this._scoped.destroy());
  }

  template() {
    return `<span class="notification-badge"></span>`;
  }

  mountChildren() {
    this._render();
  }

  _render() {
    if (!this.element) return;
    this.element.className = 'notification-badge';
    this.element.textContent = this._count > 99 ? '99+' : String(this._count);
    this.element.style.cssText = this._count > 0
      ? 'background:#ef4444;color:#fff;border-radius:9999px;padding:0.1rem 0.4rem;font-size:0.75rem;'
      : 'display:none;';
  }
}

/**
 * Mount helper for Navbar. Returns a controller with mount/destroy.
 */
export function createNotificationBadge() {
  const instance = new NotificationBadgeView();
  return {
    mount(container) {
      instance.element = instance.render();
      container.appendChild(instance.element);
      return instance.element;
    },
    destroy() { instance.destroy(); }
  };
}

export default NotificationBadgeView;
