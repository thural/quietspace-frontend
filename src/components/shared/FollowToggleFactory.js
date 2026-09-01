import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { FollowToggleView } from './FollowToggle.js';
import { FollowTogglePresenter } from './FollowTogglePresenter';

export const FollowToggleFactory = ViewPresenterFactory(FollowToggleView, FollowTogglePresenter);
export default FollowToggleFactory;
