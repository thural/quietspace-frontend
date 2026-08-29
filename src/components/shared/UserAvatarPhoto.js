import { formatPhotoData } from '@/utils/dataUtils.js';
import { toUpperFirstChar } from '@/utils/stringUtils.js';
import { getUserById } from '@/services/data/useUserData.js';
import UserAvatar from './UserAvatar.js';

/**
 * UserAvatarPhoto - Fetches and displays user avatar
 * @param {Object} options
 * @param {number|string} options.userId - User ID
 * @param {string} [options.size] - Avatar size
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserAvatarPhoto({ userId, size = '2.5rem' } = {}) {
  let root = null;
  let avatarInstance = null;

  return {
    mount(container) {
      const user = getUserById(userId);
      const photoData = user?.photo ? formatPhotoData(user.photo.type, user.photo.data) : '';
      const username = user ? toUpperFirstChar(user.username) : 'U';

      avatarInstance = UserAvatar({ size, src: photoData, chars: username });
      root = avatarInstance.mount(container);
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

export default UserAvatarPhoto;
