import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { EditCommentFormView } from './EditCommentForm.js';
import { EditCommentFormPresenter } from './EditCommentFormPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const EditCommentFormFactory = createViewPresenterFactory(
  EditCommentFormView,
  EditCommentFormPresenter,
  { editCommentForm: services.editCommentForm }
);
export default EditCommentFormFactory;
