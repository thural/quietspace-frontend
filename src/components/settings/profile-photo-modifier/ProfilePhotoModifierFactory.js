import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ProfilePhotoModifierView } from './ProfilePhotoModifier.js';
import { ProfilePhotoModifierPresenter } from './ProfilePhotoModifierPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { getSignedUserElseThrow } from '@/modules/utils/user.js';

const { profile } = ServiceRegistry.getAll();

export const ProfilePhotoModifierFactory = createViewPresenterFactory(
  ProfilePhotoModifierView,
  ProfilePhotoModifierPresenter,
  { getUserElseThrow: getSignedUserElseThrow, uploadProfilePhoto: profile.uploadProfilePhoto.bind(profile) }
);
export default ProfilePhotoModifierFactory;
