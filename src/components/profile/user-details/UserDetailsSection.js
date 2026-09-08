import { BaseView } from '@/core/BaseView';

export class UserDetailsSectionView extends BaseView {
  constructor({ user, createUserAvatarPhoto = null } = {}) {
    super({ user, createUserAvatarPhoto });
  }

  template() { return `<div class="user-details-section" style="display:flex;justify-content:space-between;align-items:flex-start;"></div>`; }

  mountChildren() {
    const { user } = this.props;
    const bio = user.settings?.bio ?? user.bio ?? '';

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

    this.element.appendChild(textBlock);

    if (this.props.createUserAvatarPhoto) {
      const avatar = this.props.createUserAvatarPhoto({ userId: user.id, size: '6rem' });
      this.element.appendChild(avatar.el || avatar.mount(document.createElement('div')));
      this.children.push(avatar);
    }
  }
}

export function UserDetailsSection(props) {
  const instance = new UserDetailsSectionView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}

export default UserDetailsSection;
