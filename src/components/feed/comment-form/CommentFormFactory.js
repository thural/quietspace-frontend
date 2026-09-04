import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentFormView } from './CommentForm.js';
import { CommentFormPresenter } from './CommentFormPresenter';
import { commentFormService } from '@/services/hook/feed/commentFormService';

export const CommentFormFactory = createViewPresenterFactory(
  CommentFormView,
  CommentFormPresenter,
  { commentForm: commentFormService }
);
export default CommentFormFactory;
