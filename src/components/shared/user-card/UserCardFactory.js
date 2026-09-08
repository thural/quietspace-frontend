import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserCardView } from './UserCard.js';
import { UserCardPresenter } from './UserCardPresenter';
import { getUserById } from '@/services/data/useUserData.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';
import { UserDetailsFactory } from '@/components/shared/UserDetailsFactory.js';
import { navigatePath } from '@/modules/router/index.js';

const baseFactory = createViewPresenterFactory(
  UserCardView,
  UserCardPresenter,
  { getUser: getUserById, getSignedUser, navigatePath }
);

export const UserCardFactory = (props) => baseFactory({
  ...props,
  createUserAvatarPhoto: UserAvatarPhotoFactory,
  createUserDetails: UserDetailsFactory,
});
export default UserCardFactory;
