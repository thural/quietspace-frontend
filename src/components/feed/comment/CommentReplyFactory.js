import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentReplyView } from './CommentReply.js';
import { CommentReplyPresenter } from './CommentReplyPresenter';

export const CommentReplyFactory = ViewPresenterFactory(CommentReplyView, CommentReplyPresenter);
export default CommentReplyFactory;
