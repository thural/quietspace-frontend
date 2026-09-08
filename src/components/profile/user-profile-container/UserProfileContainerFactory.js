import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserProfileContainerView } from './UserProfileContainer.js';
import { UserProfileContainerPresenter } from './UserProfileContainerPresenter';
import { getFollowers, getFollowings } from '@/services/data/useUserData.js';
import { getPostsByUserId } from '@/services/data/usePostData.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { DefaultContainerFactory } from '@/components/shared/DefaultContainerFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';
import { UserConnectionsFactory } from '@/components/profile/connections/UserConnectionsFactory.js';
import { FollowSectionFactory } from '@/components/profile/follow-section/FollowSectionFactory.js';
import { ProfileControlsFactory } from '@/components/profile/profile-controls/ProfileControlsFactory.js';
import { UserProfileTabsFactory } from '@/components/profile/tabs/UserProfileTabsFactory.js';
import { UserDetailsSectionFactory } from '@/components/profile/user-details/UserDetailsSectionFactory.js';
import { OutlineButtonFactory } from '@/components/shared/buttons/OutlineButtonFactory.js';

const baseFactory = createViewPresenterFactory(
  UserProfileContainerView,
  UserProfileContainerPresenter,
  { getFollowers, getFollowings, getPostsByUserId, getSignedUser }
);

export const UserProfileContainerFactory = (props) => baseFactory({
  ...props,
  createErrorComponent: ErrorComponentFactory,
  createDefaultContainer: DefaultContainerFactory,
  createLoaderStyled: LoaderStyledFactory,
  createUserConnections: UserConnectionsFactory,
  createFollowSection: FollowSectionFactory,
  createProfileControls: ProfileControlsFactory,
  createUserProfileTabs: UserProfileTabsFactory,
  createUserDetailsSection: UserDetailsSectionFactory,
  createOutlineButton: OutlineButtonFactory,
});
export default UserProfileContainerFactory;
