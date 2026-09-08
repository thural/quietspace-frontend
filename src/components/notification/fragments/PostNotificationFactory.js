import { PostNotificationView } from './PostNotification.js';
import { NotificationCardFactory } from '@/components/notification/base/NotificationCardFactory.js';

export const PostNotificationFactory = (props) => {
  const instance = new PostNotificationView({
    ...props,
    createNotificationCard: NotificationCardFactory,
  });
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
};
export default PostNotificationFactory;
