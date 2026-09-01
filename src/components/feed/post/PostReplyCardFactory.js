import { PostReplyCardView } from './PostReplyCard';
import { PostReplyCardPresenter } from './PostReplyCardPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getLatestComment as useGetLatestComment } from '@/services/data/useCommentData';
import { getUserById as useGetUserById } from '@/services/data/useUserData';

/**
 * Factory function to create PostReplyCard View + Presenter pair.
 * Ties their lifecycles together.
 */
export function createPostReplyCardFactory() {
  return createViewPresenterFactory(
    PostReplyCardView,
    PostReplyCardPresenter,
    { getUser: useGetUserById, getComment: useGetLatestComment }
  );
}

export default createPostReplyCardFactory;
