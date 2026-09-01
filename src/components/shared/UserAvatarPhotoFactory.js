import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserAvatarPhotoView } from './UserAvatarPhoto.js';
import { UserAvatarPhotoPresenter } from './UserAvatarPhotoPresenter';

export const UserAvatarPhotoFactory = ViewPresenterFactory(UserAvatarPhotoView, UserAvatarPhotoPresenter);
export default UserAvatarPhotoFactory;
