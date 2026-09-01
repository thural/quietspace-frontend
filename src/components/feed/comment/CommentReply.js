import { BaseView } from '@/core/BaseView';
import { BoxStyledView } from '@/components/shared/BoxStyled';
import { EmojiTextView } from '@/components/shared/EmojiText';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { UserAvatarPhotoView } from '@/components/shared/UserAvatarPhoto';
import CreateCommentForm from '../form/CreateCommentForm';
import { CommentControlsView } from './CommentControls';

/**
 * CommentReplyView - Reply to a comment (dumb view)
 * All business logic handled by CommentReplyPresenter.
 */
export class CommentReplyView extends BaseView {
  constructor({ comment = null, repliedComment = null } = {}) {
    super({ comment, repliedComment });
  }

  template() {
    return `<div class="comment-reply" style="display:flex;gap:0.5rem;margin-left:auto;"></div>`;
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      const err = new ErrorComponentView({ message: `error loading comment: ${error.message || error}` });
      this.element.appendChild(err.render());
      this.children.push(err);
    }
  }

  setCommentData(commentData, comment) {
    const { isOwner, isLiked } = commentData;

    const appliedStyle = isOwner ? {
      borderRadius: '1rem 0rem 1rem 1rem',
      marginLeft: 'auto'
    } : {};

    const commentBody = document.createElement('div');
    commentBody.style.cssText = 'display:flex;flex-direction:column;width:fit-content;position:relative;';
    Object.assign(commentBody.style, appliedStyle);

    const commentInner = document.createElement('div');
    commentInner.style.cssText = 'background:#f5f5f5;box-sizing:border-box;border-radius:1rem 0 1rem 0;padding:10px;';

    if (comment.repliedComment) {
      const replyCard = document.createElement('div');
      replyCard.style.cssText = 'display:flex;align-items:center;gap:0.25rem;margin-bottom:0.5rem;';

      const indicator = document.createElement('div');
      indicator.style.cssText = 'width:0.35rem;height:2rem;border-radius:1rem 0 0 1rem;background:#666;';
      replyCard.appendChild(indicator);

      const replyText = document.createElement('span');
      replyText.textContent = comment.repliedComment.text;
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

    const avatar = new UserAvatarPhotoView({ userId: this.props.comment.userId });
    this.element.appendChild(avatar.render());
    this.children.push(avatar);

    if (this.presenter.isCommentFormVisible()) {
      const commentForm = new CreateCommentForm({ postItem: this.props.comment });
      this.element.appendChild(commentForm.render());
      this.children.push(commentForm);
    }
  }

  render() {
    this.element = document.createElement('div');
    this.element.style.cssText = 'display:flex;gap:0.5rem;margin-left:auto;';
    return this.element;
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
