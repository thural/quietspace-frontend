import { BaseView } from '@/core/BaseView';
import { formatPhotoData } from '@/utils/dataUtils.js';
import { toUpperFirstChar } from '@/utils/stringUtils.js';
import { getUserById } from '@/services/data/useUserData.js';
import { UserAvatarView } from './UserAvatar.js';

/**
 * UserAvatarPhotoView - Fetches and displays user avatar
 */
export class UserAvatarPhotoView extends BaseView {
  constructor({ userId, size = '2.5rem' } = {}) {
    super({ userId, size });
  }

  template() {
    return `<div class="user-avatar-photo"></div>`;
  }

  mountChildren() {
    const user = getUserById(this.props.userId);
    const photoData = user?.photo ? formatPhotoData(user.photo.type, user.photo.data) : '';
    const username = user ? toUpperFirstChar(user.username) : 'U';

    const avatar = new UserAvatarView({ size: this.props.size, src: photoData, chars: username });
    this.element.appendChild(avatar.render());
    this.children.push(avatar);
  }
}

export function UserAvatarPhoto(props) {
  const instance = new UserAvatarPhotoView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default UserAvatarPhoto;
