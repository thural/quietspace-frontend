import { CommentNotificationView } from './CommentNotification.js';
import { NotificationCardFactory } from '@/components/notification/base/NotificationCardFactory.js';

export const CommentNotificationFactory = (props) => {
  const instance = new CommentNotificationView({
    ...props,
    createNotificationCard: NotificationCardFactory,
  });
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
};
export default CommentNotificationFactory;
