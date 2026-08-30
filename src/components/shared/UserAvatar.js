import { BaseView } from '@/core/BaseView';

/**
 * UserAvatarView - User avatar component
 */
export class UserAvatarView extends BaseView {
  constructor({ size = '2.5rem', radius = '10rem', src = '', chars = 'U' } = {}) {
    super({ size, radius, src, chars });
  }

  template() {
    return `<div class="user-avatar"></div>`;
  }

  mountChildren() {
    const el = this.element;
    Object.assign(el.style, {
      width: this.props.size, height: this.props.size, borderRadius: this.props.radius,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', background: '#e9ecef', flexShrink: '0',
    });

    if (this.props.src) {
      const img = document.createElement('img');
      img.src = this.props.src;
      img.alt = this.props.chars;
      Object.assign(img.style, { width: '100%', height: '100%', objectFit: 'cover' });
      el.appendChild(img);
    } else {
      el.textContent = this.props.chars;
      el.style.fontSize = `calc(${this.props.size} * 0.4)`;
      el.style.fontWeight = '700';
      el.style.color = '#333';
    }
  }
}

export function UserAvatar(props) {
  const instance = new UserAvatarView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default UserAvatar;
