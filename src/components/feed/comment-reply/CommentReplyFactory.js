import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentReplyView } from './CommentReply.js';
import { CommentReplyPresenter } from './CommentReplyPresenter';
import { commentService } from '@/services/hook/feed/commentService';
import { reactionService } from '@/services/hook/feed/reactionService';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';
import { EmojiTextFactory } from '@/components/shared/EmojiTextFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { CommentControlsFactory } from '@/components/feed/comment/CommentControlsFactory.js';
import { CreateCommentFormFactory } from '@/components/feed/create-comment-form/CreateCommentFormFactory.js';

const baseFactory = createViewPresenterFactory(
  CommentReplyView,
  CommentReplyPresenter,
  { comment: commentService, reaction: reactionService }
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
