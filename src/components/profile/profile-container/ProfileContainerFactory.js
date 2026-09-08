import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ProfileContainerView } from './ProfileContainer.js';
import { ProfileContainerPresenter } from './ProfileContainerPresenter';
import { getUserById, getFollowers, getFollowings } from '@/services/data/useUserData.js';
import { getPostsByUserId } from '@/services/data/usePostData.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { DefaultContainerFactory } from '@/components/shared/DefaultContainerFactory.js';
import { FollowToggleFactory } from '@/components/shared/follow-toggle/FollowToggleFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';
import { UserConnectionsFactory } from '@/components/profile/connections/UserConnectionsFactory.js';
import { FollowSectionFactory } from '@/components/profile/follow-section/FollowSectionFactory.js';
import { ProfileControlsFactory } from '@/components/profile/profile-controls/ProfileControlsFactory.js';
import { ProfileTabsFactory } from '@/components/profile/tabs/ProfileTabsFactory.js';
import { UserDetailsSectionFactory } from '@/components/profile/user-details/UserDetailsSectionFactory.js';

const baseFactory = createViewPresenterFactory(
  ProfileContainerView,
  ProfileContainerPresenter,
  { getUser: getUserById, getFollowers, getFollowings, getPostsByUserId, getSignedUser }
);

export const ProfileContainerFactory = (props) => baseFactory({
  ...props,
  createErrorComponent: ErrorComponentFactory,
  createDefaultContainer: DefaultContainerFactory,
  createFollowToggle: FollowToggleFactory,
  createLoaderStyled: LoaderStyledFactory,
  createUserConnections: UserConnectionsFactory,
  createFollowSection: FollowSectionFactory,
  createProfileControls: ProfileControlsFactory,
  createProfileTabs: ProfileTabsFactory,
  createUserDetailsSection: UserDetailsSectionFactory,
});
export default ProfileContainerFactory;
