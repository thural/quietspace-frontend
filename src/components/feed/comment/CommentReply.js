import { BaseView } from '@/core/BaseView';
import { BoxStyledView } from '@/components/shared/BoxStyled';
import { EmojiTextView } from '@/components/shared/EmojiText';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { UserAvatarPhotoView } from '@/components/shared/UserAvatarPhoto';
import { commentService } from '@/services/hook/feed/commentService';
import { reactionService } from '@/services/hook/feed/reactionService';
import { ContentType } from '@/api/schemas/common';
import { ReactionType } from '@/api/schemas/reaction';
import { EVENT, on } from '@/core/EventBus';
import CreateCommentForm from '../form/CreateCommentForm';
import { CommentControlsView } from './CommentControls';

/**
 * CommentReplyView - Reply to a comment
 * Data fetching happens in constructor; render() is DOM-only.
 */
export class CommentReplyView extends BaseView {
  constructor({ comment = null, repliedComment = null } = {}) {
    super({ comment, repliedComment });
    this._commentFormView = false;
    this._commentData = null;
    this._error = null;

    try {
      this._commentData = commentService(comment);
    } catch (error) {
      this._error = error;
    }
  }

  template() {
    return `<div class="comment-reply" style="display:flex;gap:0.5rem;margin-left:auto;"></div>`;
  }

  render() {
    this.element = document.createElement('div');
    this.element.style.cssText = 'display:flex;gap:0.5rem;margin-left:auto;';

    if (this._error) {
      const err = new ErrorComponentView({ message: this._error.message });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }

    if (!this._commentData) return this.element;

    const { isOwner, handleDeleteComment, isLiked } = this._commentData;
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

    const appliedStyle = isOwner ? {
      borderRadius: '1rem 0rem 1rem 1rem',
      marginLeft: 'auto'
    } : {};

    const commentBody = document.createElement('div');
    commentBody.style.cssText = 'display:flex;flex-direction:column;width:fit-content;position:relative;';
    Object.assign(commentBody.style, appliedStyle);

    const commentInner = document.createElement('div');
    commentInner.style.cssText = 'background:#f5f5f5;box-sizing:border-box;border-radius:1rem 0 1rem 0;padding:10px;';

    if (this.props.repliedComment) {
      const replyCard = document.createElement('div');
      replyCard.style.cssText = 'display:flex;align-items:center;gap:0.25rem;margin-bottom:0.5rem;';

      const indicator = document.createElement('div');
      indicator.style.cssText = 'width:0.35rem;height:2rem;border-radius:1rem 0 0 1rem;background:#666;';
      replyCard.appendChild(indicator);

      const replyText = document.createElement('span');
      replyText.textContent = this.props.repliedComment.text;
      replyText.style.cssText = 'width:100%;font-size:0.9rem;height:2rem;border-radius:0 0.25rem 0.25rem 0;background:#fff;padding:0 0.5rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
      replyCard.appendChild(replyText);

      commentInner.appendChild(replyCard);
    }

    const emojiText = new EmojiTextView({ text: this.props.comment.text });
    commentInner.appendChild(emojiText.render());
    this.children.push(emojiText);

    commentBody.appendChild(commentInner);

    const controls = new CommentControlsView({
      isOwner, isLiked, commentId: this.props.comment.id,
    });
    commentBody.appendChild(controls.render());
    this.children.push(controls);

    this.element.appendChild(commentBody);

    this.autoDispose(on(EVENT.COMMENT_LIKE_CLICKED, handleLikeClick));
    this.autoDispose(on(EVENT.COMMENT_REPLY_REQUESTED, handleReplyClick));
    this.autoDispose(on(EVENT.COMMENT_DELETE_REQUESTED, handleDeleteClick));

    const user = this.props.comment.userId;
    const avatar = new UserAvatarPhotoView({ userId: user });
    this.element.appendChild(avatar.render());
    this.children.push(avatar);

    if (this._commentFormView) {
      const commentForm = new CreateCommentForm({ postItem: this.props.comment });
      this.element.appendChild(commentForm.render());
      this.children.push(commentForm);
    }

    return this.element;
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

export function CommentReply(props) {
  const instance = new CommentReplyView(props);
  return {
    mount(container) {
      instance._parentEl = container;
      container.appendChild(instance.render());
      return instance.element;
    },
    destroy() { instance.destroy(); }
  };
}

export default CommentReply;
