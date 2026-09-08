import { PostLoaderView } from './PostLoader';
import { PostLoaderPresenter } from './PostLoaderPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getPostByIdFn as useGetPostById } from '@/services/data/usePostData';
import { PostCardFactory } from '@/components/feed/post-card/PostCardFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { PostSkeletonFactory } from '@/components/shared/PostSkeletonFactory.js';

export function createPostLoaderFactory() {
  const baseFactory = createViewPresenterFactory(
    PostLoaderView,
    PostLoaderPresenter,
    { getPost: useGetPostById }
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
