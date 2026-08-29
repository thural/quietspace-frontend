import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import UserAvatarPhoto from './UserAvatarPhoto.js';
import UserDetails from './UserDetails.js';
import FollowToggle from './FollowToggle.js';
import Conditional from './Conditional.js';

/**
 * UserQueryItem - User list item with avatar, details, and follow toggle
 * @param {Object} options
 * @param {Object} options.data - User data
 * @param {boolean} [options.hasFollowToggle] - Show follow toggle
 * @param {Function} [options.handleItemClick] - Click handler
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserQueryItem({ data = null, hasFollowToggle = true, handleItemClick = null } = {}) {
  let root = null;
  let avatarInstance = null;
  let detailsInstance = null;
  let followInstance = null;
  let handleClick = null;

  return {
    mount(container) {
      if (!data) return null;
      const signedUser = getSignedUser();
      if (!signedUser) throw new Error('signedUser is undefined');

      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;gap:0.75rem;padding:0.5rem;border-radius:0.5rem;cursor:pointer;';

      handleClick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (data.id === signedUser.id) {
          window.history.pushState({}, '', '/profile');
        } else {
          if (handleItemClick) handleItemClick(event);
          window.history.pushState({}, '', `/profile/${data.id}`);
        }
        window.dispatchEvent(new PopStateEvent('popstate'));
      };
      root.addEventListener('click', handleClick);

      avatarInstance = UserAvatarPhoto({ userId: data.id, size: '2.5rem' });
      avatarInstance.mount(root);

      detailsInstance = UserDetails({ user: data, scale: 4 });
      detailsInstance.mount(root);

      if (hasFollowToggle) {
        followInstance = FollowToggle({ user: data });
        followInstance.mount(root);
      }

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && handleClick) root.removeEventListener('click', handleClick);
      avatarInstance?.destroy();
      detailsInstance?.destroy();
      followInstance?.destroy();
      root?.remove();
      root = null;
      avatarInstance = null;
      detailsInstance = null;
      followInstance = null;
      handleClick = null;
    }
  };
}

export default UserQueryItem;
