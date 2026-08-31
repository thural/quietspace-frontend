import { BaseView } from '@/core/BaseView';
import { getUserById } from '@/services/data/useUserData.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import { UserAvatarPhotoView } from './UserAvatarPhoto.js';
import { UserDetailsView } from './UserDetails.js';
import { emit, EVENT } from '@/core/EventBus';

/**
 * UserCardView - User card with avatar and details
 */
export class UserCardView extends BaseView {
  constructor({ userId = null, isDisplayEmail = false, isDisplayName = true, isIgnoreNavigation = false, children = [] } = {}) {
    super({ userId, isDisplayEmail, isDisplayName, isIgnoreNavigation, children });
  }

  template() {
    return `<div class="user-card"></div>`;
  }

  render() {
    const signedUser = getSignedUser();
    const user = this.props.userId ? getUserById(this.props.userId) : getUserById(signedUser?.id);
    if (!user || !this.props.userId) {
      this.element = document.createElement('div');
      this.element.textContent = 'Loading...';
      return this.element;
    }
    return super.render();
  }

  mountChildren() {
    const signedUser = getSignedUser();
    const user = this.props.userId ? getUserById(this.props.userId) : getUserById(signedUser?.id);
    if (!user) return;

    Object.assign(this.element.style, {
      display: 'flex', alignItems: 'center', gap: '0.75rem',
      padding: '0.5rem', borderRadius: '0.5rem', cursor: 'pointer',
    });

    const avatar = new UserAvatarPhotoView({ userId: this.props.userId, size: '2.5rem' });
    this.element.appendChild(avatar.render());
    this.children.push(avatar);

    const detailsWrapper = document.createElement('div');
    const details = new UserDetailsView({
      user, scale: 5, isDisplayEmail: this.props.isDisplayEmail,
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
    const signedUser = getSignedUser();
    this.element.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.props.isIgnoreNavigation) return;
      if (this.props.userId === signedUser?.id) {
        window.history.pushState({}, '', '/profile');
      } else {
        window.history.pushState({}, '', `/profile/${this.props.userId}`);
      }
      emit(EVENT.ROUTE_NAVIGATE, `/profile/${this.props.userId}`);
    });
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
