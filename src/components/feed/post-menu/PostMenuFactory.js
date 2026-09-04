import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { PostMenuView } from './PostMenu.js';
import { PostMenuPresenter } from './PostMenuPresenter';
import { savePost } from '@/services/data/usePostData';

export const PostMenuFactory = createViewPresenterFactory(
  PostMenuView,
  PostMenuPresenter,
  { savePost }
);
export default PostMenuFactory;
