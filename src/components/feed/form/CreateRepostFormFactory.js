import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CreateRepostFormView } from './CreateRepostForm.js';
import { CreateRepostFormPresenter } from './CreateRepostFormPresenter';

export const CreateRepostFormFactory = ViewPresenterFactory(CreateRepostFormView, CreateRepostFormPresenter);
export default CreateRepostFormFactory;
