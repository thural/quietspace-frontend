import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '../user-avatar-photo/UserAvatarPhoto.js';
import { UserDetailsView } from '../UserDetails.js';

/**
 * UserCardView - User card with avatar and details (dumb view)
 * All business logic handled by UserCardPresenter.
 */
export class UserCardView extends BaseView {
  constructor({ userId = null, isDisplayEmail = false, isDisplayName = true, isIgnoreNavigation = false, children = [] } = {}) {
    super({ userId, isDisplayEmail, isDisplayName, isIgnoreNavigation, children });
    this._user = null;
    this._isLoading = true;
  }

  template() {
    return `<div class="user-card"></div>`;
  }

  setUser(user, isLoading) {
    this._user = user;
    this._isLoading = isLoading;
    if (this.element) {
      if (isLoading || !user) {
        this.element.textContent = 'Loading...';
      } else {
        this._renderContent();
      }
    }
  }

  mountChildren() {
    if (this._isLoading || !this._user) {
      this.element.textContent = 'Loading...';
      return;
    }
    this._renderContent();
  }

  _renderContent() {
    if (!this._user) return;

    this.element.textContent = '';
    Object.assign(this.element.style, {
      display: 'flex', alignItems: 'center', gap: '0.75rem',
      padding: '0.5rem', borderRadius: '0.5rem', cursor: 'pointer',
    });

    const avatar = new UserAvatarPhotoView({ userId: this.props.userId, size: '2.5rem' });
    this.element.appendChild(avatar.render());
    this.children.push(avatar);

    const detailsWrapper = document.createElement('div');
    const details = new UserDetailsView({
      user: this._user, scale: 5, isDisplayEmail: this.props.isDisplayEmail,
      isDisplayName: this.props.isDisplayName,
    });
    detailsWrapper.appendChild(details.render());
    this.children.push(details);

    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) detailsWrapper.appendChild(child);
    });

    this.element.appendChild(detailsWrapper);
  }

  bindEvents() {
    const clickHandler = () => {
      if (this.presenter) {
        this.presenter.onClick();
      }
    };
    this.element.addEventListener('click', clickHandler);
    this.autoDispose(() => this.element.removeEventListener('click', clickHandler));
  }
}

export function UserCard(props) {
  const instance = new UserCardView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default UserCard;
