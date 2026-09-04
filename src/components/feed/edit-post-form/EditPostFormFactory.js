import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { EditPostFormView } from './EditPostForm.js';
import { EditPostFormPresenter } from './EditPostFormPresenter';
import { editPostFormService } from '@/services/hook/feed/editPostFormService';

export const EditPostFormFactory = createViewPresenterFactory(
  EditPostFormView,
  EditPostFormPresenter,
  { editPostForm: editPostFormService }
);
export default EditPostFormFactory;
