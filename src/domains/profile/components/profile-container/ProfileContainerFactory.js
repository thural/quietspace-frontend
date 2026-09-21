import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ProfileContainerView } from './ProfileContainer.js';
import { ProfileContainerPresenter } from './ProfileContainerPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { DefaultContainerFactory } from '@/components/shared/DefaultContainerFactory.js';
import { FollowToggleFactory } from '@/components/shared/follow-toggle/FollowToggleFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';
import { UserConnectionsFactory } from '@/components/profile/connections/UserConnectionsFactory.js';
import { FollowSectionFactory } from '@/components/profile/follow-section/FollowSectionFactory.js';
import { ProfileControlsFactory } from '@/components/profile/profile-controls/ProfileControlsFactory.js';
import { ProfileTabsFactory } from '@/components/profile/tabs/ProfileTabsFactory.js';
import { UserDetailsSectionFactory } from '@/components/profile/user-details/UserDetailsSectionFactory.js';

const { store, user, post, accessControl } = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  ProfileContainerView,
  ProfileContainerPresenter,
  {
    getUser: user.getUserById.bind(user),
    getFollowers: user.getFollowers.bind(user),
    getFollowings: user.getFollowings.bind(user),
    getPostsByUserId: post.getPostsByUserId.bind(post),
    getSignedUser: store.getSignedUser.bind(store),
    accessControl: accessControl,
  }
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