import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { EditCommentFormView } from './EditCommentForm.js';
import { EditCommentFormPresenter } from './EditCommentFormPresenter';
import { editCommentFormService } from '@/services/hook/feed/editCommentFormService';

export const EditCommentFormFactory = createViewPresenterFactory(
  EditCommentFormView,
  EditCommentFormPresenter,
  { editCommentForm: editCommentFormService }
);
export default EditCommentFormFactory;
