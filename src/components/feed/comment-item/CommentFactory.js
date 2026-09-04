import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentBoxView } from './Comment.js';
import { CommentPresenter } from './CommentPresenter';
import { commentService } from '@/services/hook/feed/commentService';
import { reactionService } from '@/services/hook/feed/reactionService';

export const CommentFactory = createViewPresenterFactory(
  CommentBoxView,
  CommentPresenter,
  { comment: commentService, reaction: reactionService }
);
export default CommentFactory;
