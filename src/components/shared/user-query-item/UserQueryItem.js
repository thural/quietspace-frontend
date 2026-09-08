import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '../user-avatar-photo/UserAvatarPhoto.js';
import { UserDetailsView } from '../UserDetails.js';
import { FollowToggleView } from '../follow-toggle/FollowToggle.js';
import { ErrorComponentView } from '../errors/ErrorComponent.js';

/**
 * UserQueryItemView - User list item with avatar, details, and follow toggle (dumb view)
 * All business logic handled by UserQueryItemPresenter.
 */
export class UserQueryItemView extends BaseView {
  constructor({ data = null, hasFollowToggle = true, handleItemClick = null } = {}) {
    super({ data, hasFollowToggle, handleItemClick });
    this._data = null;
    this._signedUser = null;
  }

  template() {
    return `<div class="user-query-item"></div>`;
  }

  setLoading(isLoading) {
    if (isLoading) {
      this.element.textContent = '';
      const loader = document.createElement('div');
      loader.textContent = 'Loading...';
      this.element.appendChild(loader);
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      const err = new ErrorComponentView({ message: `error: ${error.message || error}` });
      this.element.appendChild(err.render());
      this.children.push(err);
    }
  }

  setData(data, signedUser) {
    this._data = data;
    this._signedUser = signedUser;

    if (!data) return;

    Object.assign(this.element.style, {
      display: 'flex', alignItems: 'center', gap: '0.75rem',
      padding: '0.5rem', borderRadius: '0.5rem', cursor: 'pointer',
    });

    const avatar = new UserAvatarPhotoView({ userId: data.id, size: '2.5rem' });
    this.element.appendChild(avatar.render());
    this.children.push(avatar);

    const details = new UserDetailsView({ user: data, scale: 4 });
    this.element.appendChild(details.render());
    this.children.push(details);

    if (this.props.hasFollowToggle) {
      const follow = new FollowToggleView({ user: data });
      this.element.appendChild(follow.render());
      this.children.push(follow);
    }
  }

  bindEvents() {
    const clickHandler = (event) => {
      this.presenter.onClick(event);
    };
    this.element.addEventListener('click', clickHandler);
    this.autoDispose(() => this.element.removeEventListener('click', clickHandler));
  }
}

export function UserQueryItem(props) {
  const instance = new UserQueryItemView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default UserQueryItem;
