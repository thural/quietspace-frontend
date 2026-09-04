import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CreateRepostFormView } from './CreateRepostForm.js';
import { CreateRepostFormPresenter } from './CreateRepostFormPresenter';
import { createRepostFormService } from '@/services/hook/feed/createRepostFormService';

export const CreateRepostFormFactory = createViewPresenterFactory(
  CreateRepostFormView,
  CreateRepostFormPresenter,
  { createRepostForm: createRepostFormService }
);
export default CreateRepostFormFactory;
