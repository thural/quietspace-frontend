import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserPostListView } from './UserPostList.js';
import { UserPostListPresenter } from './UserPostListPresenter';
import { getPostsByUserId, getRepliedPostsByUserId, getSavedPostsByUserId } from '@/services/data/usePostData.js';
import { PostCardFactory } from '@/components/feed/post-card/PostCardFactory.js';
import { PostReplyCardFactory } from '@/components/feed/post-reply-card/PostReplyCardFactory.js';
import { RepostCardFactory } from '@/components/feed/repost-card/RepostCardFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';

const baseFactory = createViewPresenterFactory(
  UserPostListView,
  UserPostListPresenter,
  { getPostsByUserId, getRepliedPostsByUserId, getSavedPostsByUserId }
);

export const UserPostListFactory = (props) => baseFactory({
  ...props,
  createPostCard: PostCardFactory,
  createPostReplyCard: PostReplyCardFactory,
  createRepostCard: RepostCardFactory,
  createErrorComponent: ErrorComponentFactory,
  createLoaderStyled: LoaderStyledFactory,
});
export default UserPostListFactory;
