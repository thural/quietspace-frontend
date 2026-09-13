import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserCardView } from './UserCard.js';
import { UserCardPresenter } from './UserCardPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';
import { UserDetailsFactory } from '@/components/shared/UserDetailsFactory.js';

const { store, user } = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  UserCardView,
  UserCardPresenter,
  { getUser: user.getUserById.bind(user), getSignedUser: store.getSignedUser.bind(store) }
);

export const UserCardFactory = (props) => baseFactory({
  ...props,
  createUserAvatarPhoto: UserAvatarPhotoFactory,
  createUserDetails: UserDetailsFactory,
});
export default UserCardFactory;