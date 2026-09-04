import { PostLoaderView } from './PostLoader';
import { PostLoaderPresenter } from './PostLoaderPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getPostByIdFn as useGetPostById } from '@/services/data/usePostData';

/**
 * Factory function to create PostLoader View + Presenter pair.
 * Ties their lifecycles together.
 */
export function createPostLoaderFactory() {
  return createViewPresenterFactory(
    PostLoaderView,
    PostLoaderPresenter,
    { getPost: useGetPostById }
  );
}

export default createPostLoaderFactory;
