import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '@/components/shared/UserAvatarPhoto';
import { replyFormService } from '@/services/hook/feed/replyFormService';
import { EmojiInputView } from '@/components/shared/EmojiInput';

/**
 * CommentReplyFormView - Reply form for comments
 */
export class CommentReplyFormView extends BaseView {
  constructor({ postId = null, parentId = null, toggleView = null } = {}) {
    super({ postId, parentId, toggleView });
  }

  template() {
    return `<div class="comment-reply-form" style="display:flex;align-items:center;gap:0.5rem;"></div>`;
  }

  mountChildren() {
    const data = replyFormService(this.props.postId, this.props.parentId, this.props.toggleView);
    const { user, commentInput, handleEmojiInput, handleSubmit } = data;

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
}

export function CommentReplyForm(props) {
  const instance = new CommentReplyFormView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CommentReplyForm;
