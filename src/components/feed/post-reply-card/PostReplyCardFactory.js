import { PostReplyCardView } from './PostReplyCard';
import { PostReplyCardPresenter } from './PostReplyCardPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getLatestComment as useGetLatestComment } from '@/services/data/useCommentData';
import { getUserById as useGetUserById } from '@/services/data/useUserData';
import { PostCardFactory } from '@/components/feed/post-card/PostCardFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { PostSkeletonFactory } from '@/components/shared/PostSkeletonFactory.js';
import { CommentFactory } from '@/components/feed/comment-item/CommentFactory.js';

export function createPostReplyCardFactory() {
  const baseFactory = createViewPresenterFactory(
    PostReplyCardView,
    PostReplyCardPresenter,
    { getUser: useGetUserById, getComment: useGetLatestComment }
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
