import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CreatePostFormView } from './CreatePostForm.js';
import { CreatePostFormPresenter } from './CreatePostFormPresenter';
import { createPostFormService } from '@/services/hook/feed/createPostFormService';

export const CreatePostFormFactory = createViewPresenterFactory(
  CreatePostFormView,
  CreatePostFormPresenter,
  { createPostForm: createPostFormService }
);
export default CreatePostFormFactory;
