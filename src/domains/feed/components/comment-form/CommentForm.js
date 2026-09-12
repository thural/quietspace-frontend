import { BaseView } from '@/core/BaseView';
import { EmojiInputView } from '@/components/shared/EmojiInput';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';

/**
 * CommentFormView - Comment input form (dumb view)
 * All business logic handled by CommentFormPresenter.
 */
export class CommentFormView extends BaseView {
  constructor({ postId = null } = {}) {
    super({ postId });
  }

  template() {
    return `<form class="comment-form" style="display:flex;flex-direction:column;gap:1rem;width:100%;"></form>`;
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      const err = new ErrorComponentView({ message: `error loading comment form: ${error.message || error}` });
      this.element.appendChild(err.render());
      this.children.push(err);
    }
  }

  setFormData(formData) {
    const { commentInput, handleEmojiInput, handleSubmit } = formData;

    const emoji = new EmojiInputView({
      value: commentInput.text,
      onChange: handleEmojiInput,
      onEnter: handleSubmit,
      placeholder: 'type a comment',
    });
    this.element.appendChild(emoji.render());
    this.children.push(emoji);
  }

  render() {
    this.element = document.createElement('div');
    return this.element;
  }
}

export function CommentForm(props) {
  const instance = new CommentFormView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CommentForm;
