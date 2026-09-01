import { CommentPanelView } from './CommentPanel';
import { CommentPanelPresenter } from './CommentPanelPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getComments as useGetComments } from '@/services/data/useCommentData';

/**
 * Factory function to create CommentPanel View + Presenter pair.
 * Ties their lifecycles together.
 */
export function createCommentPanelFactory() {
  return createViewPresenterFactory(
    CommentPanelView,
    CommentPanelPresenter,
    { comments: useGetComments }
  );
}

export default createCommentPanelFactory;
