import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserProfileContainerView } from './UserProfileContainer.js';
import { UserProfileContainerPresenter } from './UserProfileContainerPresenter';

export const UserProfileContainerFactory = ViewPresenterFactory(UserProfileContainerView, UserProfileContainerPresenter);
export default UserProfileContainerFactory;
