import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CreateCommentFormView } from './CreateCommentForm.js';
import { CreateCommentFormPresenter } from './CreateCommentFormPresenter';

export const CreateCommentFormFactory = ViewPresenterFactory(CreateCommentFormView, CreateCommentFormPresenter);
export default CreateCommentFormFactory;
