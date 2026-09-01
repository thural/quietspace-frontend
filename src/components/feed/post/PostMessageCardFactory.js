import { PostMessageCardView } from './PostMessageCard';
import { PostMessageCardPresenter } from './PostMessageCardPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getPostByIdFn as useGetPostById } from '@/services/data/usePostData';

/**
 * Factory function to create PostMessageCard View + Presenter pair.
 * Ties their lifecycles together.
 */
export function createPostMessageCardFactory() {
  return createViewPresenterFactory(
    PostMessageCardView,
    PostMessageCardPresenter,
    { getPost: useGetPostById }
  );
}

export default createPostMessageCardFactory;
