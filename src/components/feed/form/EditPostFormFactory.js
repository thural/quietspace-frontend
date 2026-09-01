import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { EditPostFormView } from './EditPostForm.js';
import { EditPostFormPresenter } from './EditPostFormPresenter';

export const EditPostFormFactory = ViewPresenterFactory(EditPostFormView, EditPostFormPresenter);
export default EditPostFormFactory;
