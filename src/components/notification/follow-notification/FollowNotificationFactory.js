import { FollowNotificationView } from './FollowNotification';
import { FollowNotificationPresenter } from './FollowNotificationPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getUserById } from '@/services/data/useUserData.js';

export const FollowNotificationFactory = createViewPresenterFactory(
  FollowNotificationView,
  FollowNotificationPresenter,
  { getUser: getUserById }
);
export default FollowNotificationFactory;
