import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserProfileContainerView } from './UserProfileContainer.js';
import { UserProfileContainerPresenter } from './UserProfileContainerPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { getSignedUser } from '@/modules/utils/user.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { DefaultContainerFactory } from '@/components/shared/DefaultContainerFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';
import { UserConnectionsFactory } from '@/components/profile/connections/UserConnectionsFactory.js';
import { FollowSectionFactory } from '@/components/profile/follow-section/FollowSectionFactory.js';
import { ProfileControlsFactory } from '@/components/profile/profile-controls/ProfileControlsFactory.js';
import { UserProfileTabsFactory } from '@/components/profile/tabs/UserProfileTabsFactory.js';
import { UserDetailsSectionFactory } from '@/components/profile/user-details/UserDetailsSectionFactory.js';
import { OutlineButtonFactory } from '@/components/shared/buttons/OutlineButtonFactory.js';

const { user, post } = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  UserProfileContainerView,
  UserProfileContainerPresenter,
  {
    getFollowers: user.getFollowers.bind(user),
    getFollowings: user.getFollowings.bind(user),
    getPostsByUserId: post.getPostsByUserId.bind(post),
    getSignedUser,
  }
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
