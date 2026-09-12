import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { PostMenuView } from './PostMenu.js';
import { PostMenuPresenter } from './PostMenuPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { ListMenuFactory } from '@/components/shared/ListMenuFactory.js';

const { post } = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  PostMenuView,
  PostMenuPresenter,
  { savePost: post.savePost.bind(post) }
);

export const PostMenuFactory = (props) => baseFactory({
  ...props,
  createListMenu: ListMenuFactory,
});
export default PostMenuFactory;
