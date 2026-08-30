import { BaseView } from '@/core/BaseView';
import { genNotificationText } from '@/utils/notificationUtils.js';
import { NotificationCardView } from '../base/NotificationCard.js';

export class PostNotificationView extends BaseView {
  constructor({ notification } = {}) {
    super({ notification });
  }

  template() { return `<div class="post-notification"></div>`; }

  mountChildren() {
    const card = new NotificationCardView({
      notification: this.props.notification,
      onClick: (event) => { event.preventDefault(); },
      text: genNotificationText(this.props.notification.type)
    });
    this.element.appendChild(card.render());
    this.children.push(card);
  }
}

export function PostNotification(props) {
  const instance = new PostNotificationView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default PostNotification;
