import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentReplyView } from './CommentReply.js';
import { CommentReplyPresenter } from './CommentReplyPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';
import { EmojiTextFactory } from '@/components/shared/EmojiTextFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { CommentControlsFactory } from '@/components/feed/comment/CommentControlsFactory.js';
import { CreateCommentFormFactory } from '@/components/feed/create-comment-form/CreateCommentFormFactory.js';

const services = ServiceRegistry.getAll();

const baseFactory = createViewPresenterFactory(
  CommentReplyView,
  CommentReplyPresenter,
  { comment: services.comment, reaction: services.reaction }
);

export const CommentReplyFactory = (props) => baseFactory({
  ...props,
  createEmojiText: EmojiTextFactory,
  createErrorComponent: ErrorComponentFactory,
  createUserAvatarPhoto: UserAvatarPhotoFactory,
  createCommentControls: CommentControlsFactory,
  createCommentForm: CreateCommentFormFactory,
});
export default CommentReplyFactory;
