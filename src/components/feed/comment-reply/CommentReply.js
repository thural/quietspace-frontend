import { BaseView } from '@/core/BaseView';

/**
 * CommentReplyView - Reply to a comment (dumb view)
 * All business logic handled by CommentReplyPresenter.
 */
export class CommentReplyView extends BaseView {
  constructor({ comment = null, repliedComment = null, createEmojiText = null, createErrorComponent = null, createUserAvatarPhoto = null, createCommentControls = null, createCommentForm = null } = {}) {
    super({ comment, repliedComment, createEmojiText, createErrorComponent, createUserAvatarPhoto, createCommentControls, createCommentForm });
  }

  template() {
    return `<div class="comment-reply" style="display:flex;gap:0.5rem;margin-left:auto;"></div>`;
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      if (this.props.createErrorComponent) {
        const err = this.props.createErrorComponent({ message: `error loading comment: ${error.message || error}` });
        err.mount(this.element);
        this.children.push(err);
      }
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

    if (this.props.createEmojiText) {
      const emojiText = this.props.createEmojiText({ text: this.props.comment.text });
      emojiText.mount(commentInner);
      this.children.push(emojiText);
    }

    commentBody.appendChild(commentInner);

    if (this.props.createCommentControls) {
      const controls = this.props.createCommentControls({
        isOwner, isLiked, commentId: this.props.comment.id,
      });
      controls.mount(commentBody);
      this.children.push(controls);
    }

    this.element.appendChild(commentBody);

    if (this.props.createUserAvatarPhoto) {
      const avatar = this.props.createUserAvatarPhoto({ userId: this.props.comment.userId });
      avatar.mount(this.element);
      this.children.push(avatar);
    }

    if (this.presenter.isCommentFormVisible() && this.props.createCommentForm) {
      const commentForm = this.props.createCommentForm({ postItem: this.props.comment });
      commentForm.mount(this.element);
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
