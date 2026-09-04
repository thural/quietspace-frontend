import { BaseView } from '@/core/BaseView';
import { FollowToggleView } from '@/components/shared/follow-toggle/FollowToggle.js';
import { NotificationCardView } from '@/components/notification/base/NotificationCard.js';
import { NotificationSkeletonView } from '@/components/shared/NotificationSkeleton.js';

/**
 * FollowNotificationView - Follow notification display
 * Dumb UI view that only handles DOM rendering.
 * Business logic is delegated to FollowNotificationPresenter.
 */
export class FollowNotificationView extends BaseView {
  constructor({ notification } = {}) {
    super({ notification });
    this._user = null;
    this._isLoading = true;
    this._error = null;
  }

  template() { return `<div class="follow-notification"></div>`; }

  render() {
    this.element = document.createElement('div');

    if (this._isLoading) {
      const skeleton = new NotificationSkeletonView();
      this.element.appendChild(skeleton.render());
      this.children.push(skeleton);
    } else if (this._user) {
      const { actorId } = this.props.notification;

      const follow = new FollowToggleView({ user: this._user });
      const followEl = document.createElement('div');
      followEl.appendChild(follow.render());
      this.children.push(follow);

      const card = new NotificationCardView({
        notification: this.props.notification,
        onClick: (event) => { this.props.onProfileClick?.(event, actorId); },
        text: 'followed you',
        children: [followEl]
      });
      this.element.appendChild(card.render());
      this.children.push(card);
    }

    return this.element;
  }

  setUser(user) {
    this._user = user;
  }

  setLoading(isLoading) {
    this._isLoading = isLoading;
  }

  setError(error) {
    this._error = error;
  }
}

import { createFollowNotificationFactory } from './FollowNotificationFactory';

const _factory = createFollowNotificationFactory();

export function FollowNotification(props) {
  return _factory(props);
}
export default FollowNotification;
