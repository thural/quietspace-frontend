import { BaseView } from '@/core/BaseView';
import { commentFormService } from '@/services/hook/feed/commentFormService';
import { EmojiInputView } from '@/components/shared/EmojiInput';

/**
 * CommentFormView - Comment input form
 */
export class CommentFormView extends BaseView {
  constructor({ postId = null } = {}) {
    super({ postId });
  }

  template() {
    return `<form class="comment-form" style="display:flex;flex-direction:column;gap:1rem;width:100%;"></form>`;
  }

  mountChildren() {
    const data = commentFormService(this.props.postId);
    const { commentInput, handleEmojiInput, handleSubmit } = data;

    const emoji = new EmojiInputView({
      value: commentInput.text,
      onChange: handleEmojiInput,
      onEnter: handleSubmit,
      placeholder: 'type a comment',
    });
    this.element.appendChild(emoji.render());
    this.children.push(emoji);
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
