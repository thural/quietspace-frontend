import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { PostCardView } from './PostCard';
import { PostCardPresenter } from './PostCardPresenter';
import { postService } from '@/services/hook/feed/postService';
import { reactionService } from '@/services/hook/feed/reactionService';

export function createPostCardFactory() {
  return createViewPresenterFactory(
    PostCardView,
    PostCardPresenter,
    { post: postService, reaction: reactionService }
  );
}

export const PostCardFactory = createPostCardFactory;
export default createPostCardFactory;
