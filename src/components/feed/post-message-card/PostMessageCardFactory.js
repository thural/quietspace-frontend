import { PostMessageCardView } from './PostMessageCard';
import { PostMessageCardPresenter } from './PostMessageCardPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { PostMessageSkeletonFactory } from '@/components/shared/PostMessageSkeletonFactory.js';
import { PostCardBaseFactory } from '@/components/feed/post/PostCardBaseFactory.js';

const { post } = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  PostMessageCardView,
  PostMessageCardPresenter,
  { getPost: post.getPostById.bind(post) }
);

export const createPostMessageCardFactory = (props) => baseFactory({
  ...props,
  createErrorComponent: ErrorComponentFactory,
  createPostMessageSkeleton: PostMessageSkeletonFactory,
  createPostCardBase: PostCardBaseFactory,
});

export default createPostMessageCardFactory;
