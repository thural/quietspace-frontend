import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { PostMenuView } from './PostMenu.js';
import { PostMenuPresenter } from './PostMenuPresenter';

export const PostMenuFactory = ViewPresenterFactory(PostMenuView, PostMenuPresenter);
export default PostMenuFactory;
