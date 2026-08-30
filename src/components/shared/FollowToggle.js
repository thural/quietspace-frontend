import { BaseView } from '@/core/BaseView';
import { getUserById, toggleFollow } from '@/services/data/useUserData.js';
import { LightButtonView } from './buttons/LightButton.js';

/**
 * FollowToggleView - Follow/unfollow toggle button
 */
export class FollowToggleView extends BaseView {
  constructor({ user = null } = {}) {
    super({ user });
  }

  template() {
    return `<div class="follow-toggle"></div>`;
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
    const { user } = this.props;
    const followStatus = user.isFollowing ? 'unfollow' : 'follow';

    const button = new LightButtonView({
      name: followStatus,
      handleClick: (event) => {
        event.stopPropagation();
        event.preventDefault();
        toggleFollow(user.id);
      },
    });
    this.element.appendChild(button.render());
    this.children.push(button);
  }
}

export function FollowToggle(props) {
  const instance = new FollowToggleView(props);
  return {
    mount(container) {
      const el = instance.render();
      if (el) container.appendChild(el);
      return el;
    },
    destroy() { instance.destroy(); }
  };
}

export default FollowToggle;
