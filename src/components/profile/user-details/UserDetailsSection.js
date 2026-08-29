import Typography from "@/components/shared/Typography.js";
import UserAvatarPhoto from "@/components/shared/UserAvatarPhoto.js";

/**
 * UserDetailsSection - Displays user avatar, username, and bio
 * @param {Object} options
 * @param {Object} options.user - User data
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserDetailsSection({ user } = {}) {
  let root = null;
  let avatarInstance = null;

  return {
    mount(container) {
      const bio = user.settings?.bio ?? user.bio ?? '';

      root = document.createElement('div');
      root.style.cssText = 'display:flex;justify-content:space-between;align-items:flex-start;';

      const textBlock = document.createElement('div');
      textBlock.style.cssText = 'flex:1;';

      const usernameEl = document.createElement('h2');
      usernameEl.style.cssText = 'margin:0;font-size:1.75rem;font-weight:700;';
      usernameEl.textContent = user.username;
      textBlock.appendChild(usernameEl);

      const bioEl = document.createElement('p');
      bioEl.style.cssText = 'margin:0.5rem 0 0;font-size:1rem;white-space:pre-wrap;line-height:1.25rem;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;';
      bioEl.textContent = bio;
      textBlock.appendChild(bioEl);

      root.appendChild(textBlock);

      avatarInstance = UserAvatarPhoto({ userId: user.id, size: '6rem' });
      avatarInstance.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      avatarInstance?.destroy();
      root?.remove();
      root = null;
      avatarInstance = null;
    }
  };
}

export default UserDetailsSection;
