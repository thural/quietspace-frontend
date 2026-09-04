import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { FollowToggleView } from './FollowToggle.js';
import { FollowTogglePresenter } from './FollowTogglePresenter';
import { toggleFollow } from '@/services/data/useUserData.js';

export const FollowToggleFactory = createViewPresenterFactory(
  FollowToggleView,
  FollowTogglePresenter,
  { toggleFollow }
);
export default FollowToggleFactory;
