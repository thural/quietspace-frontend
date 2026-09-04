import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserProfileContainerView } from './UserProfileContainer.js';
import { UserProfileContainerPresenter } from './UserProfileContainerPresenter';
import { getFollowers, getFollowings } from '@/services/data/useUserData.js';
import { getPostsByUserId } from '@/services/data/usePostData.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';

export const UserProfileContainerFactory = createViewPresenterFactory(
  UserProfileContainerView,
  UserProfileContainerPresenter,
  { getFollowers, getFollowings, getPostsByUserId, getSignedUser }
);
export default UserProfileContainerFactory;
