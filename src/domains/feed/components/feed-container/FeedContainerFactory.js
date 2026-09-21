import { FeedContainerView } from './FeedContainer';
import { FeedContainerPresenter } from './FeedContainerPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { createPostCardFactory } from '@/components/feed/post-card/PostCardFactory.js';
import { RepostCardFactory } from '@/components/feed/repost-card/RepostCardFactory.js';
import { PostListBoxView } from '@/components/feed/post/PostList.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';
import { InfinateScrollContainerFactory } from '@/components/shared/InfinateScrollContainerFactory.js';
import { ToggleFormSectionFactory } from '@/components/feed/fragments/ToggleFormSectionFactory.js';

const services = ServiceRegistry.getAll();
const accessControl = services.accessControl;

function createPostListFactory() {
  const postCardFactory = createPostCardFactory();
  const repostCardFactory = RepostCardFactory;
  return function factory(props = {}) {
    const instance = new PostListBoxView({
      ...props,
      createPostCard: postCardFactory,
      createRepostCard: repostCardFactory,
    });
    return {
      mount(c) { c.appendChild(instance.render()); return instance.element; },
      destroy() { instance.destroy(); },
    };
  };
}

export function createFeedContainerFactory() {
  const baseFactory = createViewPresenterFactory(
    FeedContainerView,
    FeedContainerPresenter,
    { feed: services.feed, accessControl: accessControl }
  );

  return function factory(props = {}) {
    return baseFactory({
      ...props,
      createErrorComponent: ErrorComponentFactory,
      createLoaderStyled: LoaderStyledFactory,
      createPostList: createPostListFactory(),
      createInfiniteScroll: InfinateScrollContainerFactory,
      createToggleFormSection: ToggleFormSectionFactory,
    });
  };
}
export default createFeedContainerFactory;
