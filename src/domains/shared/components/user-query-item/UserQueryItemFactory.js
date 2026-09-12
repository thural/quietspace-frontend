import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserQueryItemView } from './UserQueryItem.js';
import { UserQueryItemPresenter } from './UserQueryItemPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';
import { UserDetailsFactory } from '@/components/shared/UserDetailsFactory.js';
import { FollowToggleFactory } from '@/components/shared/follow-toggle/FollowToggleFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';

const { router, store } = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  UserQueryItemView,
  UserQueryItemPresenter,
  { getSignedUser: store.getSignedUser.bind(store), navigatePath: router.navigatePath?.bind(router) }
);

export const UserQueryItemFactory = (props) => baseFactory({
  ...props,
  createUserAvatarPhoto: UserAvatarPhotoFactory,
  createUserDetails: UserDetailsFactory,
  createFollowToggle: FollowToggleFactory,
  createErrorComponent: ErrorComponentFactory,
});
export default UserQueryItemFactory;