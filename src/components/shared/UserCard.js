import { getUserById } from '@/services/data/useUserData.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import UserAvatarPhoto from './UserAvatarPhoto.js';
import UserDetails from './UserDetails.js';

/**
 * UserCard - User card with avatar and details
 * @param {Object} options
 * @param {number|string} [options.userId] - User ID
 * @param {boolean} [options.isDisplayEmail] - Show email
 * @param {boolean} [options.isDisplayName] - Show name
 * @param {boolean} [options.isIgnoreNavigation] - Disable navigation
 * @param {HTMLElement[]} [options.children] - Child elements
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserCard({ userId = null, isDisplayEmail = false, isDisplayName = true, isIgnoreNavigation = false, children = [] } = {}) {
  let root = null;
  let avatarInstance = null;
  let detailsInstance = null;
  let handleClick = null;

  return {
    mount(container) {
      const signedUser = getSignedUser();
      const user = userId ? getUserById(userId) : getUserById(signedUser?.id);
      if (!user || !userId) {
        root = document.createElement('div');
        root.textContent = 'Loading...';
        container.appendChild(root);
        return root;
      }

      root = document.createElement('div');
      root.style.cssText = 'display:flex;align-items:center;gap:0.75rem;padding:0.5rem;border-radius:0.5rem;cursor:pointer;';

      handleClick = (e) => {
        e.stopPropagation();
        if (isIgnoreNavigation) return;
        if (userId === signedUser?.id) {
          window.history.pushState({}, '', '/profile');
        } else {
          window.history.pushState({}, '', `/profile/${userId}`);
        }
        window.dispatchEvent(new PopStateEvent('popstate'));
      };
      root.addEventListener('click', handleClick);

      avatarInstance = UserAvatarPhoto({ userId, size: '2.5rem' });
      avatarInstance.mount(root);

      const detailsWrapper = document.createElement('div');
      detailsInstance = UserDetails({ user, scale: 5, isDisplayEmail, isDisplayName });
      detailsInstance.mount(detailsWrapper);
      root.appendChild(detailsWrapper);

      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) detailsWrapper.appendChild(child);
      });

      container.appendChild(root);
      return root;
    },

    destroy() {
      if (root && handleClick) root.removeEventListener('click', handleClick);
      avatarInstance?.destroy();
      detailsInstance?.destroy();
      root?.remove();
      root = null;
      avatarInstance = null;
      detailsInstance = null;
      handleClick = null;
    }
  };
}

export default UserCard;
