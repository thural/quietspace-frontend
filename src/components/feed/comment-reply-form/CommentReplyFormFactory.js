import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentReplyFormView } from './CommentReplyForm.js';
import { CommentReplyFormPresenter } from './CommentReplyFormPresenter';
import { replyFormService } from '@/services/hook/feed/replyFormService';

export const CommentReplyFormFactory = createViewPresenterFactory(
  CommentReplyFormView,
  CommentReplyFormPresenter,
  { replyForm: replyFormService }
);
export default CommentReplyFormFactory;
