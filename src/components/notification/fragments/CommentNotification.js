import { BaseView } from '@/core/BaseView';
import { NotificationUtils } from '@/modules/utils/notification';
import { NotificationCardView } from '../base/NotificationCard.js';

export class CommentNotificationView extends BaseView {
  constructor({ notification } = {}) {
    super({ notification });
  }

  template() { return `<div class="comment-notification"></div>`; }

  mountChildren() {
    const card = new NotificationCardView({
      notification: this.props.notification,
      onClick: (event) => { event.preventDefault(); },
      text: NotificationUtils.genNotificationText(this.props.notification.type)
    });
    this.element.appendChild(card.render());
    this.children.push(card);
  }
}

export function CommentNotification(props) {
  const instance = new CommentNotificationView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default CommentNotification;
