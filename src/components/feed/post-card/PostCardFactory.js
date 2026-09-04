import { PostCardView } from './PostCard';
import { PostCardPresenter } from './PostCardPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { postService } from '@/services/hook/feed/postService';
import { reactionService } from '@/services/hook/feed/reactionService';

/**
 * Factory function to create PostCard View + Presenter pair.
 * Ties their lifecycles together.
 */
export function createPostCardFactory() {
  return createViewPresenterFactory(
    PostCardView,
    PostCardPresenter,
    { post: postService, reaction: reactionService }
  );
}

export default createPostCardFactory;
