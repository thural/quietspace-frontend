import { BaseView } from '@/core/BaseView';

/**
 * FollowToggleView - Follow/unfollow toggle button (dumb view)
 * All business logic handled by FollowTogglePresenter.
 */
export class FollowToggleView extends BaseView {
  constructor({ user = null, createLightButton = null } = {}) {
    super({ user, createLightButton });
    this._user = null;
  }

  template() {
    return `<div class="follow-toggle"></div>`;
  }

  setUser(user) {
    this._user = user;
    if (this.element) {
      this.element.textContent = '';
      this.children = [];
      if (this._user) {
        this._renderButton();
      }
    }
  }

  mountChildren() {
    if (this._user) {
      this._renderButton();
    }
  }

  _renderButton() {
    if (!this._user) return;

    const followStatus = this._user.isFollowing ? 'unfollow' : 'follow';

    if (this.props.createLightButton) {
      const button = this.props.createLightButton({
        name: followStatus,
        handleClick: (event) => {
          event.stopPropagation();
          event.preventDefault();
          if (this.presenter) {
            this.presenter.onToggleFollow();
          }
        },
      });
      button.mount(this.element);
      this.children.push(button);
    }
  }
}

export function FollowToggle(props) {
  const instance = new FollowToggleView(props);
  return {
    mount(container) {
      if (instance.props.user) {
        instance.setUser(instance.props.user);
      }
      container.appendChild(instance.render());
      return instance.element;
    },
    destroy() { instance.destroy(); }
  };
}

export default FollowToggle;
