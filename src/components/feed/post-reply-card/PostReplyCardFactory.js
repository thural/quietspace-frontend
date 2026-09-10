import { PostReplyCardView } from './PostReplyCard';
import { PostReplyCardPresenter } from './PostReplyCardPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { PostCardFactory } from '@/components/feed/post-card/PostCardFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { PostSkeletonFactory } from '@/components/shared/PostSkeletonFactory.js';
import { CommentFactory } from '@/components/feed/comment-item/CommentFactory.js';

const { user, comments } = ServiceRegistry.getAll();

export function createPostReplyCardFactory() {
  const baseFactory = createViewPresenterFactory(
    PostReplyCardView,
    PostReplyCardPresenter,
    { getUser: user.getUserById.bind(user), getComment: comments.getLatestComment.bind(comments) }
  );

  return function factory(props = {}) {
    return baseFactory({
      ...props,
      createPostCard: PostCardFactory,
      createErrorComponent: ErrorComponentFactory,
      createPostSkeleton: PostSkeletonFactory,
      createComment: CommentFactory,
    });
  };
}

export default createPostReplyCardFactory;
