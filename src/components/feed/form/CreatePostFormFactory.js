import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CreatePostFormView } from './CreatePostForm.js';
import { CreatePostFormPresenter } from './CreatePostFormPresenter';

export const CreatePostFormFactory = ViewPresenterFactory(CreatePostFormView, CreatePostFormPresenter);
export default CreatePostFormFactory;
