import { PostCardView } from './PostCardView.jsx';
import { PostCardPresenter } from './PostCardPresenter.jsx';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { postService } from '@/services/hook/feed/postService';
import { reactionService } from '@/services/hook/feed/reactionService';

/**
 * Factory function to create JSX-based PostCard View + Presenter pair.
 * Uses surgical DOM updates via view.nodes.* pointers.
 */
export function createPostCardJsxFactory() {
  return createViewPresenterFactory(
    PostCardView,
    PostCardPresenter,
    { post: postService, reaction: reactionService }
  );
}

export default createPostCardJsxFactory;
