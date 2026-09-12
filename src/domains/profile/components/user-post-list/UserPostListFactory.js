import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { UserPostListView } from './UserPostList.js';
import { UserPostListPresenter } from './UserPostListPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { PostCardFactory } from '@/components/feed/post-card/PostCardFactory.js';
import { PostReplyCardFactory } from '@/components/feed/post-reply-card/PostReplyCardFactory.js';
import { RepostCardFactory } from '@/components/feed/repost-card/RepostCardFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';

const { post } = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  UserPostListView,
  UserPostListPresenter,
  {
    getPostsByUserId: post.getPostsByUserId.bind(post),
    getRepliedPostsByUserId: post.getRepliedPostsByUserId.bind(post),
    getSavedPostsByUserId: post.getSavedPostsByUserId.bind(post),
  }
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
