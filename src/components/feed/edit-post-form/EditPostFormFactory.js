import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { EditPostFormView } from './EditPostForm.js';
import { EditPostFormPresenter } from './EditPostFormPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const EditPostFormFactory = createViewPresenterFactory(
  EditPostFormView,
  EditPostFormPresenter,
  { editPostForm: services.editPostForm }
);
export default EditPostFormFactory;
