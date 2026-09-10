import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserCardView } from './UserCard.js';
import { UserCardPresenter } from './UserCardPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { getSignedUser } from '@/modules/utils/user.js';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';
import { UserDetailsFactory } from '@/components/shared/UserDetailsFactory.js';
import { navigatePath } from '@/modules/router/index.js';

const { user } = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  UserCardView,
  UserCardPresenter,
  { getUser: user.getUserById.bind(user), getSignedUser, navigatePath }
);

export const UserCardFactory = (props) => baseFactory({
  ...props,
  createUserAvatarPhoto: UserAvatarPhotoFactory,
  createUserDetails: UserDetailsFactory,
});
export default UserCardFactory;
