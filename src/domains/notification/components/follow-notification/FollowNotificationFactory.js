import { FollowNotificationView } from './FollowNotification';
import { FollowNotificationPresenter } from './FollowNotificationPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const { user } = ServiceRegistry.getAll();

export const FollowNotificationFactory = createViewPresenterFactory(
  FollowNotificationView,
  FollowNotificationPresenter,
  { getUser: user.getUserById.bind(user) }
);
export default FollowNotificationFactory;
