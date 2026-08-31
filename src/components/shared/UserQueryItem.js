import { BaseView } from '@/core/BaseView';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import { UserAvatarPhotoView } from './UserAvatarPhoto.js';
import { UserDetailsView } from './UserDetails.js';
import { FollowToggleView } from './FollowToggle.js';
import { ConditionalView } from './Conditional.js';
import { emit, EVENT } from '@/core/EventBus';

/**
 * UserQueryItemView - User list item with avatar, details, and follow toggle
 */
export class UserQueryItemView extends BaseView {
  constructor({ data = null, hasFollowToggle = true, handleItemClick = null } = {}) {
    super({ data, hasFollowToggle, handleItemClick });
  }

  template() {
    return `<div class="user-query-item"></div>`;
  }

  render() {
    if (!this.props.data) {
      this.element = document.createElement('div');
      return this.element;
    }
    const signedUser = getSignedUser();
    if (!signedUser) throw new Error('signedUser is undefined');
    return super.render();
  }

  mountChildren() {
    if (!this.props.data) return;
    const signedUser = getSignedUser();
    if (!signedUser) return;

    Object.assign(this.element.style, {
      display: 'flex', alignItems: 'center', gap: '0.75rem',
      padding: '0.5rem', borderRadius: '0.5rem', cursor: 'pointer',
    });

    const avatar = new UserAvatarPhotoView({ userId: this.props.data.id, size: '2.5rem' });
    this.element.appendChild(avatar.render());
    this.children.push(avatar);

    const details = new UserDetailsView({ user: this.props.data, scale: 4 });
    this.element.appendChild(details.render());
    this.children.push(details);

    if (this.props.hasFollowToggle) {
      const follow = new FollowToggleView({ user: this.props.data });
      this.element.appendChild(follow.render());
      this.children.push(follow);
    }
  }

  bindEvents() {
    const signedUser = getSignedUser();
    this.element.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (this.props.data.id === signedUser.id) {
        window.history.pushState({}, '', '/profile');
      } else {
        if (this.props.handleItemClick) this.props.handleItemClick(event);
        window.history.pushState({}, '', `/profile/${this.props.data.id}`);
      }
      emit(EVENT.ROUTE_NAVIGATE, `/profile/${this.props.data.id}`);
    });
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
