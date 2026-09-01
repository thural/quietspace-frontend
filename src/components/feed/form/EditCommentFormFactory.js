import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { EditCommentFormView } from './EditCommentForm.js';
import { EditCommentFormPresenter } from './EditCommentFormPresenter';

export const EditCommentFormFactory = ViewPresenterFactory(EditCommentFormView, EditCommentFormPresenter);
export default EditCommentFormFactory;
