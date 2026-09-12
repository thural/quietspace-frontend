import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentReplyFormView } from './CommentReplyForm.js';
import { CommentReplyFormPresenter } from './CommentReplyFormPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const CommentReplyFormFactory = createViewPresenterFactory(
  CommentReplyFormView,
  CommentReplyFormPresenter,
  { replyForm: services.replyForm }
);
export default CommentReplyFormFactory;
