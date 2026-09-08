import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { FollowToggleView } from './FollowToggle.js';
import { FollowTogglePresenter } from './FollowTogglePresenter';
import { toggleFollow } from '@/services/data/useUserData.js';
import { LightButtonFactory } from '@/components/shared/buttons/LightButtonFactory.js';

const baseFactory = createViewPresenterFactory(
  FollowToggleView,
  FollowTogglePresenter,
  { toggleFollow }
);

export const FollowToggleFactory = (props) => baseFactory({
  ...props,
  createLightButton: LightButtonFactory,
});
export default FollowToggleFactory;
