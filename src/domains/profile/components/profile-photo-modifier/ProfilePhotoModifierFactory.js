import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ProfilePhotoModifierView } from './ProfilePhotoModifier.js';
import { ProfilePhotoModifierPresenter } from './ProfilePhotoModifierPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const { store, profile } = ServiceRegistry.getAll();

export const ProfilePhotoModifierFactory = createViewPresenterFactory(
  ProfilePhotoModifierView,
  ProfilePhotoModifierPresenter,
  { getUserElseThrow: store.getSignedUserElseThrow.bind(store), uploadProfilePhoto: profile.uploadProfilePhoto.bind(profile) }
);
export default ProfilePhotoModifierFactory;