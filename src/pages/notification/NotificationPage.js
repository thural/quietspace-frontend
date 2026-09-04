import NotificationContainer from '../../components/notification/notification-container/NotificationContainer.js';

/**
 * NotificationPage - Notification page
 * @returns {{ mount: Function, destroy: Function }}
 */
export function NotificationPage() {
  let instance = null;

  return {
    mount(container) {
      instance = NotificationContainer();
      return instance.mount(container);
    },

    destroy() {
      instance?.destroy();
      instance = null;
    }
  };
}

export default NotificationPage;
