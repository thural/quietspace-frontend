import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { FollowToggleView } from './FollowToggle.js';
import { FollowTogglePresenter } from './FollowTogglePresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { LightButtonFactory } from '@/components/shared/buttons/LightButtonFactory.js';

const { user } = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  FollowToggleView,
  FollowTogglePresenter,
  { toggleFollow: user.toggleFollow.bind(user) }
);

export const FollowToggleFactory = (props) => baseFactory({
  ...props,
  createLightButton: LightButtonFactory,
});
export default FollowToggleFactory;
