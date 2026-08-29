import UserCard from "@/components/shared/UserCard.js";
import { useNotificationStore } from "@/services/store/zustand.js";

/**
 * NotificationCard - Displays a notification with actor info and seen tracking
 * @param {Object} options
 * @param {Object} options.notification - Notification data
 * @param {Function} [options.onClick] - Click handler
 * @param {string} [options.text] - Notification text
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function NotificationCard({ notification, onClick = null, text = '', children = [] } = {}) {
  let root = null;
  let userCardInstance = null;
  let observer = null;
  let seenHandled = false;

  const { id, actorId } = notification;
  const { clientMethods } = useNotificationStore.getState();
  const { isClientConnected, setNotificationSeen } = clientMethods;

  return {
    mount(container) {
      const textEl = document.createElement('p');
      textEl.style.cssText = 'margin:0;font-size:1rem;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;';
      textEl.textContent = text;
      textEl.className = 'message';

      const childArray = Array.isArray(children) ? children : [children];
      userCardInstance = UserCard({ userId: actorId, children: [textEl] });

      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;width:100%;border-bottom:.1rem solid #e9ecef;padding:0.5rem 0;';

      const userCardWrapper = document.createElement('div');
      userCardInstance.mount(userCardWrapper);
      root.appendChild(userCardWrapper);

      childArray.forEach(child => {
        if (child instanceof HTMLElement) root.appendChild(child);
      });

      if (onClick) {
        root.addEventListener('click', onClick);
      }

      observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !seenHandled) {
          seenHandled = true;
          if (isClientConnected && !notification.isSeen) {
            setNotificationSeen(id);
          }
        }
      });
      observer.observe(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      observer?.disconnect();
      if (root && onClick) root.removeEventListener('click', onClick);
      userCardInstance?.destroy();
      root?.remove();
      root = null;
      userCardInstance = null;
      observer = null;
    }
  };
}

export default NotificationCard;
