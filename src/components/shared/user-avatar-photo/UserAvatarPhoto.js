import { BaseView } from '@/core/BaseView';
import { DataUtils } from '@/modules/utils/data';
import { StringUtils } from '@/modules/utils/string';
import { UserAvatarView } from '../UserAvatar.js';

/**
 * UserAvatarPhotoView - Displays user avatar (dumb view)
 * All business logic handled by UserAvatarPhotoPresenter.
 */
export class UserAvatarPhotoView extends BaseView {
  constructor({ userId, size = '2.5rem' } = {}) {
    super({ userId, size });
    this._user = null;
  }

  template() {
    return `<div class="user-avatar-photo"></div>`;
  }

  setUser(user) {
    this._user = user;
    if (this.element) {
      this._renderAvatar();
    }
  }

  mountChildren() {
    this._renderAvatar();
  }

  _renderAvatar() {
const photoData = this._user?.photo ? DataUtils.formatPhotoData(this._user.photo.type, this._user.photo.data) : '';
const username = this._user ? StringUtils.toUpperFirstChar(this._user.username) : 'U';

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
