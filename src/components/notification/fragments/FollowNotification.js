import FollowToggle from "@/components/shared/FollowToggle.js";
import NotificationCard from "../base/NotificationCard.js";
import NotificationSkeleton from "@/components/shared/NotificationSkeleton.js";
import { getUserById } from "@/services/data/useUserData.js";
import { emit, EVENT } from "@/core/EventBus.js";

/**
 * FollowNotification - Notification for follow events
 * @param {Object} options
 * @param {Object} options.notification - Notification data
 * @returns {{ mount: Function, destroy: Function }}
 */
export function FollowNotification({ notification } = {}) {
  let cardInstance = null;
  let skeletonInstance = null;
  let root = null;
  let followInstance = null;

  const { actorId } = notification;

  return {
    mount(container) {
      root = document.createElement('div');

      skeletonInstance = NotificationSkeleton();
      skeletonInstance.mount(root);
      container.appendChild(root);

      getUserById(actorId).then((user) => {
        if (!root) return;
        skeletonInstance?.destroy();
        skeletonInstance = null;
        root.innerHTML = '';

        if (!user) return;

        const handleClick = (event) => {
          event.preventDefault();
          emit(EVENT.ROUTE_NAVIGATE, `/profile/${actorId}`);
        };

        followInstance = FollowToggle({ user });
        const followEl = document.createElement('div');
        followInstance.mount(followEl);

        cardInstance = NotificationCard({
          notification,
          onClick: handleClick,
          text: 'followed you',
          children: [followEl]
        });
        cardInstance.mount(root);
      });

      return root;
    },

    destroy() {
      cardInstance?.destroy();
      followInstance?.destroy();
      skeletonInstance?.destroy();
      root?.remove();
      root = null;
      cardInstance = null;
      followInstance = null;
      skeletonInstance = null;
    }
  };
}

export default FollowNotification;
