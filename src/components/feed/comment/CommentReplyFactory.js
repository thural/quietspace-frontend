import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentReplyView } from './CommentReply.js';
import { CommentReplyPresenter } from './CommentReplyPresenter';
import { commentService } from '@/services/hook/feed/commentService';
import { reactionService } from '@/services/hook/feed/reactionService';

export const CommentReplyFactory = createViewPresenterFactory(
  CommentReplyView,
  CommentReplyPresenter,
  { comment: commentService, reaction: reactionService }
);
export default CommentReplyFactory;
