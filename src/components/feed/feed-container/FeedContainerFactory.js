import { FeedContainerView } from './FeedContainer';
import { FeedContainerPresenter } from './FeedContainerPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { feedService } from '@/services/hook/feed/feedService';

/**
 * Factory function to create FeedContainer View + Presenter pair.
 * Ties their lifecycles together.
 */
export function createFeedContainerFactory() {
  return createViewPresenterFactory(
    FeedContainerView,
    FeedContainerPresenter,
    { feed: feedService }
  );
}

export default createFeedContainerFactory;
