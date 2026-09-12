import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CreateCommentFormView } from './CreateCommentForm.js';
import { CreateCommentFormPresenter } from './CreateCommentFormPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const CreateCommentFormFactory = createViewPresenterFactory(
  CreateCommentFormView,
  CreateCommentFormPresenter,
  { createCommentForm: services.createCommentForm }
);
export default CreateCommentFormFactory;
