import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserAvatarPhotoView } from './UserAvatarPhoto.js';
import { UserAvatarPhotoPresenter } from './UserAvatarPhotoPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { UserAvatarFactory } from '@/components/shared/UserAvatarFactory.js';

const { user } = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  UserAvatarPhotoView,
  UserAvatarPhotoPresenter,
  { getUser: user.getUserById.bind(user) }
);

export const UserAvatarPhotoFactory = (props) => baseFactory({
  ...props,
  createUserAvatar: UserAvatarFactory,
});
export default UserAvatarPhotoFactory;
