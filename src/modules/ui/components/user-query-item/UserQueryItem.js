import { BaseView } from '@/core/BaseView';

/**
 * UserQueryItemView - User list item with avatar, details, and follow toggle (dumb view)
 * All business logic handled by UserQueryItemPresenter.
 */
export class UserQueryItemView extends BaseView {
  constructor({ data = null, hasFollowToggle = true, handleItemClick = null, createUserAvatarPhoto = null, createUserDetails = null, createFollowToggle = null, createErrorComponent = null } = {}) {
    super({ data, hasFollowToggle, handleItemClick, createUserAvatarPhoto, createUserDetails, createFollowToggle, createErrorComponent });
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
      const err = this.props.createErrorComponent
        ? this.props.createErrorComponent({ message: `error: ${error.message || error}` })
        : null;
      if (err) {
        err.mount(this.element);
        this.children.push(err);
      }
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

    if (this.props.createUserAvatarPhoto) {
      const avatar = this.props.createUserAvatarPhoto({ userId: data.id, size: '2.5rem' });
      avatar.mount(this.element);
      this.children.push(avatar);
    }

    if (this.props.createUserDetails) {
      const details = this.props.createUserDetails({ user: data, scale: 4 });
      details.mount(this.element);
      this.children.push(details);
    }

    if (this.props.hasFollowToggle && this.props.createFollowToggle) {
      const follow = this.props.createFollowToggle({ user: data });
      follow.mount(this.element);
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
