import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentReplyFormView } from './CommentReplyForm.js';
import { CommentReplyFormPresenter } from './CommentReplyFormPresenter';

export const CommentReplyFormFactory = ViewPresenterFactory(CommentReplyFormView, CommentReplyFormPresenter);
export default CommentReplyFormFactory;
