import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentBoxView } from './Comment.js';
import { CommentPresenter } from './CommentPresenter';

export const CommentFactory = ViewPresenterFactory(CommentBoxView, CommentPresenter);
export default CommentFactory;
