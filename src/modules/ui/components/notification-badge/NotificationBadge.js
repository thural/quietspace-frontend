import { BaseView } from '@/core/BaseView';

/**
 * NotificationBadgeView - Unread-notification count badge (dumb view)
 * All business logic handled by NotificationBadgePresenter.
 */
export class NotificationBadgeView extends BaseView {
  constructor() {
    super();
    this._count = 0;
  }

  template() {
    return `<span class="notification-badge"></span>`;
  }

  setCount(count) {
    this._count = count;
    this._render();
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
