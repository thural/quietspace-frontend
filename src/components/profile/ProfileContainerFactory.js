import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ProfileContainerView } from './ProfileContainer.js';
import { ProfileContainerPresenter } from './ProfileContainerPresenter';
import { getUserById, getFollowers, getFollowings } from '@/services/data/useUserData.js';
import { getPostsByUserId } from '@/services/data/usePostData.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';

export const ProfileContainerFactory = createViewPresenterFactory(
  ProfileContainerView,
  ProfileContainerPresenter,
  { getUser: getUserById, getFollowers, getFollowings, getPostsByUserId, getSignedUser }
);
export default ProfileContainerFactory;
