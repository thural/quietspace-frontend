import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ProfileContainerView } from './ProfileContainer.js';
import { ProfileContainerPresenter } from './ProfileContainerPresenter';

export const ProfileContainerFactory = ViewPresenterFactory(ProfileContainerView, ProfileContainerPresenter);
export default ProfileContainerFactory;
