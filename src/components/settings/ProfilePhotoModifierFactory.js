import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ProfilePhotoModifierView } from './ProfilePhotoModifier.js';
import { ProfilePhotoModifierPresenter } from './ProfilePhotoModifierPresenter';
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { uploadProfilePhoto } from '@/services/data/useUserData.js';

export const ProfilePhotoModifierFactory = createViewPresenterFactory(
  ProfilePhotoModifierView,
  ProfilePhotoModifierPresenter,
  { getUserElseThrow: getSignedUserElseThrow, uploadProfilePhoto }
);
export default ProfilePhotoModifierFactory;
