import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentFormView } from './CommentForm.js';
import { CommentFormPresenter } from './CommentFormPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const CommentFormFactory = createViewPresenterFactory(
  CommentFormView,
  CommentFormPresenter,
  { commentForm: services.commentForm }
);
export default CommentFormFactory;
