import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CreateCommentFormView } from './CreateCommentForm.js';
import { CreateCommentFormPresenter } from './CreateCommentFormPresenter';
import { createCommentFormService } from '@/services/hook/feed/createCommentFormService';

export const CreateCommentFormFactory = createViewPresenterFactory(
  CreateCommentFormView,
  CreateCommentFormPresenter,
  { createCommentForm: createCommentFormService }
);
export default CreateCommentFormFactory;
