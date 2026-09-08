import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { CommentBoxView } from './Comment.js';
import { CommentPresenter } from './CommentPresenter';
import { commentService } from '@/services/hook/feed/commentService';
import { reactionService } from '@/services/hook/feed/reactionService';
import { UserAvatarPhotoFactory } from '@/components/shared/user-avatar-photo/UserAvatarPhotoFactory.js';
import { EmojiTextFactory } from '@/components/shared/EmojiTextFactory.js';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { CommentControlsFactory } from '@/components/feed/comment/CommentControlsFactory.js';
import { CreateCommentFormFactory } from '@/components/feed/create-comment-form/CreateCommentFormFactory.js';

const baseFactory = createViewPresenterFactory(
  CommentBoxView,
  CommentPresenter,
  { comment: commentService, reaction: reactionService }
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
