import { BaseView } from '@/core/BaseView';
import { ConditionalView } from '@/components/shared/Conditional';
import { EmojiInputView } from '@/components/shared/EmojiInput';
import { UserAvatarPhotoView } from '@/components/shared/UserAvatarPhoto';

/**
 * ReplyInputView - Reply input with avatar
 */
export class ReplyInputView extends BaseView {
  constructor({ inputValue = '', handleChange = null, handleSubmit = null, isWithAvatar = true, userId = null, placeholder = 'type a comment' } = {}) {
    super({ inputValue, handleChange, handleSubmit, isWithAvatar, userId, placeholder });
  }

  template() {
    return `<div class="reply-input" style="display:flex;align-items:center;gap:0.5rem;width:100%;"></div>`;
  }

  mountChildren() {
    if (this.props.isWithAvatar) {
      const avatar = new UserAvatarPhotoView({ userId: this.props.userId, size: '2rem' });
      this.element.appendChild(avatar.render());
      this.children.push(avatar);
    }

    const formWrapper = document.createElement('div');
    formWrapper.style.width = '100%';

    const emoji = new EmojiInputView({
      value: this.props.inputValue,
      onChange: this.props.handleChange,
      onEnter: this.props.handleSubmit,
      placeholder: this.props.placeholder,
    });
    formWrapper.appendChild(emoji.render());
    this.children.push(emoji);

    this.element.appendChild(formWrapper);
  }

  bindEvents() {
    const handler = (e) => e.stopPropagation();
    this.element.addEventListener('click', handler);
    this.autoDispose(() => this.element.removeEventListener('click', handler));
  }
}

export function ReplyInput(props) {
  const instance = new ReplyInputView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ReplyInput;
