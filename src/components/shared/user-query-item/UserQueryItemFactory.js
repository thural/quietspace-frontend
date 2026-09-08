import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserQueryItemView } from './UserQueryItem.js';
import { UserQueryItemPresenter } from './UserQueryItemPresenter';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';
import { UserDetailsFactory } from '@/components/shared/UserDetailsFactory.js';
import { FollowToggleFactory } from '@/components/shared/follow-toggle/FollowToggleFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';

const baseFactory = createViewPresenterFactory(
  UserQueryItemView,
  UserQueryItemPresenter,
  { getSignedUser }
);

export const UserQueryItemFactory = (props) => baseFactory({
  ...props,
  createUserAvatarPhoto: UserAvatarPhotoFactory,
  createUserDetails: UserDetailsFactory,
  createFollowToggle: FollowToggleFactory,
  createErrorComponent: ErrorComponentFactory,
});
export default UserQueryItemFactory;
