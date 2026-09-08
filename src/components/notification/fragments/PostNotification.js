import { BaseView } from '@/core/BaseView';
import { NotificationUtils } from '@/modules/utils';

export class PostNotificationView extends BaseView {
  constructor({ notification, createNotificationCard = null } = {}) {
    super({ notification, createNotificationCard });
  }

  template() { return `<div class="post-notification"></div>`; }

  mountChildren() {
    if (!this.props.createNotificationCard) return;
    const card = this.props.createNotificationCard({
      notification: this.props.notification,
      onClick: (event) => { event.preventDefault(); },
      text: NotificationUtils.genNotificationText(this.props.notification.type)
    });
    card.mount(this.element);
    this.children.push(card);
  }
}

export function PostNotification(props) {
  const instance = new PostNotificationView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default PostNotification;
