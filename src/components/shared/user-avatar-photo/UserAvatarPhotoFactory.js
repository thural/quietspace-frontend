import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserAvatarPhotoView } from './UserAvatarPhoto.js';
import { UserAvatarPhotoPresenter } from './UserAvatarPhotoPresenter';
import { getUserById } from '@/services/data/useUserData.js';
import { UserAvatarFactory } from '@/components/shared/UserAvatarFactory.js';

const baseFactory = createViewPresenterFactory(
  UserAvatarPhotoView,
  UserAvatarPhotoPresenter,
  { getUser: getUserById }
);

export const UserAvatarPhotoFactory = (props) => baseFactory({
  ...props,
  createUserAvatar: UserAvatarFactory,
});
export default UserAvatarPhotoFactory;
