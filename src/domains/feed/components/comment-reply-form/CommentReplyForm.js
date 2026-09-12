import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '@/components/shared/user-avatar-photo/UserAvatarPhoto';
import { EmojiInputView } from '@/components/shared/EmojiInput';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';

/**
 * CommentReplyFormView - Reply form for comments (dumb view)
 * All business logic handled by CommentReplyFormPresenter.
 */
export class CommentReplyFormView extends BaseView {
  constructor({ postId = null, parentId = null, toggleView = null } = {}) {
    super({ postId, parentId, toggleView });
  }

  template() {
    return `<div class="comment-reply-form" style="display:flex;align-items:center;gap:0.5rem;"></div>`;
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      const err = new ErrorComponentView({ message: `error loading reply form: ${error.message || error}` });
      this.element.appendChild(err.render());
      this.children.push(err);
    }
  }

  setFormData(formData) {
    const { user, commentInput, handleEmojiInput, handleSubmit } = formData;

    const avatar = new UserAvatarPhotoView({ userId: user.id });
    this.element.appendChild(avatar.render());
    this.children.push(avatar);

    const formWrapper = document.createElement('div');
    formWrapper.style.width = '100%';

    const emoji = new EmojiInputView({
      value: commentInput.text,
      onChange: handleEmojiInput,
      onEnter: handleSubmit,
      placeholder: 'type a comment',
    });
    formWrapper.appendChild(emoji.render());
    this.children.push(emoji);

    this.element.appendChild(formWrapper);
  }

  render() {
    this.element = document.createElement('div');
    return this.element;
  }
}

export function CommentReplyForm(props) {
  const instance = new CommentReplyFormView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CommentReplyForm;
