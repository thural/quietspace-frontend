import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserAvatarPhotoView } from './UserAvatarPhoto.js';
import { UserAvatarPhotoPresenter } from './UserAvatarPhotoPresenter';
import { getUserById } from '@/services/data/useUserData.js';

export const UserAvatarPhotoFactory = createViewPresenterFactory(
  UserAvatarPhotoView,
  UserAvatarPhotoPresenter,
  { getUser: getUserById }
);
export default UserAvatarPhotoFactory;
