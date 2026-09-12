import { PostLoaderView } from './PostLoader';
import { PostLoaderPresenter } from './PostLoaderPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { PostCardFactory } from '@/components/feed/post-card/PostCardFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { PostSkeletonFactory } from '@/components/shared/PostSkeletonFactory.js';

const { post } = ServiceRegistry.getAll();

export function createPostLoaderFactory() {
  const baseFactory = createViewPresenterFactory(
    PostLoaderView,
    PostLoaderPresenter,
    { getPost: post.getPostById.bind(post) }
  );

  return function factory(props = {}) {
    return baseFactory({
      ...props,
      createPostCard: PostCardFactory,
      createErrorComponent: ErrorComponentFactory,
      createPostSkeleton: PostSkeletonFactory,
    });
  };
}

export default createPostLoaderFactory;
