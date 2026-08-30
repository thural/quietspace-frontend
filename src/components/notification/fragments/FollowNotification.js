import { BaseView } from '@/core/BaseView';
import { FollowToggleView } from '@/components/shared/FollowToggle.js';
import { NotificationCardView } from '../base/NotificationCard.js';
import { NotificationSkeletonView } from '@/components/shared/NotificationSkeleton.js';
import { getUserById } from '@/services/data/useUserData.js';
import { emit, EVENT } from '@/core/EventBus.js';

export class FollowNotificationView extends BaseView {
  constructor({ notification } = {}) {
    super({ notification });
  }

  template() { return `<div class="follow-notification"></div>`; }

  render() {
    this.element = document.createElement('div');
    const skeleton = new NotificationSkeletonView();
    this.element.appendChild(skeleton.render());
    this.children.push(skeleton);

    const { actorId } = this.props.notification;

    getUserById(actorId).then((user) => {
      if (!this.element) return;
      skeleton.destroy();
      this.element.textContent = '';
      this.children = this.children.filter(c => c !== skeleton);

      if (!user) return;

      const follow = new FollowToggleView({ user });
      const followEl = document.createElement('div');
      followEl.appendChild(follow.render());
      this.children.push(follow);

      const card = new NotificationCardView({
        notification: this.props.notification,
        onClick: (event) => { event.preventDefault(); emit(EVENT.ROUTE_NAVIGATE, `/profile/${actorId}`); },
        text: 'followed you',
        children: [followEl]
      });
      this.element.appendChild(card.render());
      this.children.push(card);
    });

    return this.element;
  }
}

export function FollowNotification(props) {
  const instance = new FollowNotificationView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default FollowNotification;
