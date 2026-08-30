import { BaseView } from '@/core/BaseView';

/**
 * NotificationSkeletonView - Loading skeleton for notifications
 */
export class NotificationSkeletonView extends BaseView {
  template() {
    return `
      <div class="notification-skeleton" style="display:flex;height:3.5rem;width:100%;padding:0.5rem 0;justify-content:space-between;gap:1rem;border-bottom:1px solid lightgrey;">
        <div style="max-width:2.5rem;min-width:2.5rem;max-height:2.5rem;border-radius:50%;background:#e9ecef;"></div>
        <div style="flex:1;display:flex;align-items:center;"><div style="height:1rem;background:#e9ecef;border-radius:0.5rem;width:60%;"></div></div>
      </div>
    `;
  }
}

export function NotificationSkeleton(props) {
  const instance = new NotificationSkeletonView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default NotificationSkeleton;
