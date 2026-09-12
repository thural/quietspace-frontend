import { NotificationCardView } from './NotificationCard.js';
import { UserCardFactory } from '@/components/shared/user-card/UserCardFactory.js';

export function NotificationCardFactory(props = {}) {
  const instance = new NotificationCardView({
    ...props,
    createUserCard: UserCardFactory,
  });
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default NotificationCardFactory;
