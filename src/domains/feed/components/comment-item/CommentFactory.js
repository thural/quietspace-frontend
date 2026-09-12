import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentBoxView } from './Comment.js';
import { CommentPresenter } from './CommentPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';
import { EmojiTextFactory } from '@/components/shared/EmojiTextFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { CommentControlsFactory } from '@/components/feed/comment/CommentControlsFactory.js';
import { CreateCommentFormFactory } from '@/components/feed/create-comment-form/CreateCommentFormFactory.js';

const services = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  CommentBoxView,
  CommentPresenter,
  { comment: services.comment, reaction: services.reaction }
);

export const CommentFactory = (props) => baseFactory({
  ...props,
  createUserAvatarPhoto: UserAvatarPhotoFactory,
  createEmojiText: EmojiTextFactory,
  createErrorComponent: ErrorComponentFactory,
  createCommentControls: CommentControlsFactory,
  createCommentForm: CreateCommentFormFactory,
});
export default CommentFactory;
