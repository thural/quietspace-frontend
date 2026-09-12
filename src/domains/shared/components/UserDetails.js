import { BaseView } from '@/core/BaseView';

const SCALE_SIZES = ['0.875rem', '1rem', '1rem', '1.25rem', '1.5rem', '1.75rem', '2rem'];

/**
 * UserDetailsView - Displays user details (username, email)
 */
export class UserDetailsView extends BaseView {
  constructor({ user = null, scale = 3, isDisplayEmail = true, isDisplayName = true } = {}) {
    super({ user, scale, isDisplayEmail, isDisplayName });
  }

  template() {
    return `<div class="user-details"></div>`;
  }

  render() {
    if (!this.props.user) {
      this.element = document.createElement('div');
      return this.element;
    }
    return super.render();
  }

  mountChildren() {
    if (!this.props.user) return;
    const { user, scale, isDisplayEmail, isDisplayName } = this.props;
    const clampedScale = typeof scale === 'number' ? Math.min(6, Math.max(1, scale)) : 3;
    const fontSize = Math.min(2, Math.max(0.8, 3 / clampedScale));

    Object.assign(this.element.style, { display: 'flex', flexDirection: 'column', gap: '0.25rem' });

    if (isDisplayName && user.username) {
      const tag = `h${clampedScale}`;
      const heading = document.createElement(tag);
      heading.className = 'username';
      heading.textContent = user.username;
      heading.style.margin = '0';
      heading.style.fontSize = SCALE_SIZES[clampedScale] || '1rem';
      this.element.appendChild(heading);
    }

    if (isDisplayEmail && user.email) {
      const emailEl = document.createElement('p');
      emailEl.className = 'email';
      emailEl.textContent = user.email;
      Object.assign(emailEl.style, {
        margin: '0', fontSize: `${fontSize}rem`, overflow: 'hidden',
        textOverflow: 'ellipsis', whiteSpace: 'nowrap',
      });
      this.element.appendChild(emailEl);
    }
  }
}

export function UserDetails(props) {
  const instance = new UserDetailsView(props);
  return {
    mount(container) {
      const el = instance.render();
      if (el) container.appendChild(el);
      return el;
    },
    destroy() { instance.destroy(); }
  };
}

export default UserDetails;
