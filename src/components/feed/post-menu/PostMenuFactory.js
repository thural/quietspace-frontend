import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { PostMenuView } from './PostMenu.js';
import { PostMenuPresenter } from './PostMenuPresenter';
import { savePost } from '@/services/data/usePostData';
import { ListMenuFactory } from '@/components/shared/ListMenuFactory.js';

const baseFactory = createViewPresenterFactory(
  PostMenuView,
  PostMenuPresenter,
  { savePost }
);

export const PostMenuFactory = (props) => baseFactory({
  ...props,
  createListMenu: ListMenuFactory,
});
export default PostMenuFactory;
