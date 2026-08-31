import { BaseView } from '@/core/BaseView';
import { OverlayView } from '@/components/shared/Overlay';
import { UserAvatarPhotoView } from '@/components/shared/UserAvatarPhoto';
import { EmojiTextView } from '@/components/shared/EmojiText';
import { commentService } from '@/services/hook/feed/commentService';
import { reactionService } from '@/services/hook/feed/reactionService';
import { ContentType } from '@/api/schemas/common';
import { ReactionType } from '@/api/schemas/reaction';
import { EVENT, on } from '@/core/EventBus';
import CreateCommentForm from '../form/CreateCommentForm';
import { CommentControlsView } from './CommentControls';

/**
 * CommentBoxView - Comment display component
 * Data fetching happens in constructor; mountChildren() is DOM-only.
 */
export class CommentBoxView extends BaseView {
  constructor({ comment = null, repliedComment = null } = {}) {
    super({ comment, repliedComment });
    this._commentFormView = false;
    this._commentData = null;

    try {
      this._commentData = commentService(comment);
    } catch (error) {
      this._error = error;
    }
  }

  template() {
    return `<div class="comment-box" style="padding:0.5rem;margin:0.5rem 0;"></div>`;
  }

  mountChildren() {
    if (!this._commentData) return;

    const { user, handleDeleteComment, isLiked } = this._commentData;
    const handleReaction = reactionService(this.props.comment.id);
    const handleLikeClick = (e) => {
      if (e?.detail?.commentId === this.props.comment.id) {
        handleReaction(ContentType.COMMENT, ReactionType.LIKE);
      }
    };
    const handleReplyClick = (e) => {
      if (e?.detail?.commentId === this.props.comment.id) this._toggleCommentForm();
    };
    const handleDeleteClick = (e) => {
      if (e?.detail?.commentId === this.props.comment.id) handleDeleteComment();
    };

    const mainEl = document.createElement('div');
    mainEl.style.cssText = 'display:flex;gap:0.5rem;';

    const avatar = new UserAvatarPhotoView({ userId: this.props.comment.userId, size: '2rem' });
    mainEl.appendChild(avatar.render());
    this.children.push(avatar);

    const commentEl = document.createElement('div');
    commentEl.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

    const textEl = document.createElement('div');
    textEl.style.cssText = 'display:inline-block;margin:0;padding:0 10px;width:fit-content;position:relative;box-sizing:border-box;background:#f5f5f5;border-radius:0rem 1rem 1rem 1rem;';

    const emojiText = new EmojiTextView({ text: this.props.comment.text });
    textEl.appendChild(emojiText.render());
    this.children.push(emojiText);

    commentEl.appendChild(textEl);

    const controls = new CommentControlsView({
      isOwner: this.props.comment.userId === user.id,
      isLiked, commentId: this.props.comment.id,
    });
    commentEl.appendChild(controls.render());
    this.children.push(controls);

    mainEl.appendChild(commentEl);
    this.element.appendChild(mainEl);

    this.autoDispose(on(EVENT.COMMENT_LIKE_CLICKED, handleLikeClick));
    this.autoDispose(on(EVENT.COMMENT_REPLY_REQUESTED, handleReplyClick));
    this.autoDispose(on(EVENT.COMMENT_DELETE_REQUESTED, handleDeleteClick));

    if (this._commentFormView) {
      const commentForm = new CreateCommentForm({ postItem: this.props.comment });
      this.element.appendChild(commentForm.render());
      this.children.push(commentForm);
    }
  }

  _toggleCommentForm() {
    this._commentFormView = !this._commentFormView;
    this.destroy();
    this.element = null;
    this.children = [];
    this.render();
    if (this._parentEl) {
      this._parentEl.appendChild(this.element);
    }
  }
}

export function CommentBox(props) {
  const instance = new CommentBoxView(props);
  return {
    mount(container) {
      instance._parentEl = container;
      container.appendChild(instance.render());
      return instance.element;
    },
    destroy() { instance.destroy(); }
  };
}

export default CommentBox;
