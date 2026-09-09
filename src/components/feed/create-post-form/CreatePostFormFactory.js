import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CreatePostFormView } from './CreatePostForm.js';
import { CreatePostFormPresenter } from './CreatePostFormPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const CreatePostFormFactory = createViewPresenterFactory(
  CreatePostFormView,
  CreatePostFormPresenter,
  { createPostForm: services.createPostForm }
);
export default CreatePostFormFactory;
