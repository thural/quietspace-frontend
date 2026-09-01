import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentFormView } from './CommentForm.js';
import { CommentFormPresenter } from './CommentFormPresenter';

export const CommentFormFactory = ViewPresenterFactory(CommentFormView, CommentFormPresenter);
export default CommentFormFactory;
