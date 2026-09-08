import { BaseView } from '@/core/BaseView';
import { DataUtils, StringUtils } from '@/modules/utils';

/**
 * UserAvatarPhotoView - Displays user avatar (dumb view)
 * All business logic handled by UserAvatarPhotoPresenter.
 */
export class UserAvatarPhotoView extends BaseView {
  constructor({ userId, size = '2.5rem', createUserAvatar = null } = {}) {
    super({ userId, size, createUserAvatar });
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
    const child = this.props.createUserAvatar
      ? this.props.createUserAvatar({ size: this.props.size, src: photoData, chars: username })
      : null;
    if (child) {
      child.mount(this.element);
      this.children.push(child);
    }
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
