import { FeedContainerView } from './FeedContainerView.jsx';
import { FeedContainerPresenter } from './FeedContainerPresenter.jsx';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { feedService } from '@/services/hook/feed/feedService';

/**
 * Factory function to create JSX-based FeedContainer View + Presenter pair.
 * Uses surgical DOM updates via view.nodes.* pointers.
 */
export function createFeedContainerJsxFactory() {
  return createViewPresenterFactory(
    FeedContainerView,
    FeedContainerPresenter,
    { feed: feedService }
  );
}

export default createFeedContainerJsxFactory;