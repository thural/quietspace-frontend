import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ProfilePhotoModifierView } from './ProfilePhotoModifier.js';
import { ProfilePhotoModifierPresenter } from './ProfilePhotoModifierPresenter';

export const ProfilePhotoModifierFactory = ViewPresenterFactory(ProfilePhotoModifierView, ProfilePhotoModifierPresenter);
export default ProfilePhotoModifierFactory;
