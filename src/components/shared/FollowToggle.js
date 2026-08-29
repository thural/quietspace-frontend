import { getUserById, toggleFollow } from '@/services/data/useUserData.js';
import LightButton from './buttons/LightButton.js';

/**
 * FollowToggle - Follow/unfollow toggle button
 * @param {Object} options
 * @param {Object} options.user - User object
 * @returns {{ mount: Function, destroy: Function }}
 */
export function FollowToggle({ user = null } = {}) {
  let root = null;
  let buttonInstance = null;

  return {
    mount(container) {
      if (!user) return null;
      const followStatus = user.isFollowing ? 'unfollow' : 'follow';

      const handleFollowToggle = (event) => {
        event.stopPropagation();
        event.preventDefault();
        toggleFollow(user.id);
      };

      buttonInstance = LightButton({ name: followStatus, handleClick: handleFollowToggle });
      root = buttonInstance.mount(container);
      return root;
    },

    destroy() {
      buttonInstance?.destroy();
      root?.remove();
      root = null;
      buttonInstance = null;
    }
  };
}

export default FollowToggle;
