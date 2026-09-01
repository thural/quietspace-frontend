import { CommentPanelView } from './CommentPanelView.jsx';
import { CommentPanelPresenter } from './CommentPanelPresenter.jsx';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { feedService } from '@/services/hook/feed/feedService';

/**
 * Factory function to create JSX-based CommentPanel View + Presenter pair.
 * Uses surgical DOM updates via view.nodes.* pointers.
 */
export function createCommentPanelJsxFactory() {
  return createViewPresenterFactory(
    CommentPanelView,
    CommentPanelPresenter,
    { feed: feedService }
  );
}

export default createCommentPanelJsxFactory;