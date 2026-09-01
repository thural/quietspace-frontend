import { FollowNotificationView } from './FollowNotification';
import { FollowNotificationPresenter } from './FollowNotificationPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getUserById } from '@/services/data/useUserData.js';

/**
 * Factory function to create FollowNotification View + Presenter pair.
 * Ties their lifecycles together.
 */
export function createFollowNotificationFactory() {
  return createViewPresenterFactory(
    FollowNotificationView,
    FollowNotificationPresenter,
    { getUser: getUserById }
  );
}

export default createFollowNotificationFactory;
