import { BaseView } from '@/core/BaseView';

export class CommentBoxView extends BaseView {
  constructor({ comment = null, repliedComment = null, createUserAvatarPhoto = null, createEmojiText = null, createErrorComponent = null, createCommentControls = null, createCommentForm = null } = {}) {
    super({ comment, repliedComment, createUserAvatarPhoto, createEmojiText, createErrorComponent, createCommentControls, createCommentForm });
  }

  template() {
    return `<div class="comment-box" style="padding:0.5rem;margin:0.5rem 0;"></div>`;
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

  setCommentData(commentData, _comment) {
    const { user, isLiked } = commentData;

    const mainEl = document.createElement('div');
    mainEl.style.cssText = 'display:flex;gap:0.5rem;';

    if (this.props.createUserAvatarPhoto) {
      const avatar = this.props.createUserAvatarPhoto({ userId: this.props.comment.userId, size: '2rem' });
      avatar.mount(mainEl);
      this.children.push(avatar);
    }

    const commentEl = document.createElement('div');
    commentEl.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

    const textEl = document.createElement('div');
    textEl.style.cssText = 'display:inline-block;margin:0;padding:0 10px;width:fit-content;position:relative;box-sizing:border-box;background:#f5f5f5;border-radius:0rem 1rem 1rem 1rem;';

    if (this.props.createEmojiText) {
      const emojiText = this.props.createEmojiText({ text: this.props.comment.text });
      emojiText.mount(textEl);
      this.children.push(emojiText);
    }

    commentEl.appendChild(textEl);

    if (this.props.createCommentControls) {
      const controls = this.props.createCommentControls({
        isOwner: this.props.comment.userId === user.id,
        isLiked, commentId: this.props.comment.id,
      });
      controls.mount(commentEl);
      this.children.push(controls);
    }

    mainEl.appendChild(commentEl);
    this.element.appendChild(mainEl);

    if (this.presenter.isCommentFormVisible() && this.props.createCommentForm) {
      const commentForm = this.props.createCommentForm({ postItem: this.props.comment });
      commentForm.mount(this.element);
      this.children.push(commentForm);
    }
  }

  render() {
    this.element = document.createElement('div');
    return this.element;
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
