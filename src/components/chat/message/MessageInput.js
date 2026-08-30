import { BaseView } from '@/core/BaseView';
import { FormStyledView } from '@/components/shared/FormStyled.js';
import { EmojiInputView } from '@/components/shared/EmojiInput.js';

const messageInputStyles = {
  inputSection: { zIndex: '1', marginTop: 'auto' },
  inputForm: { gap: '1rem', color: 'black', width: '100%', height: '100%', margin: 'auto', display: 'flex', flexFlow: 'row nowrap', boxSizing: 'border-box', alignItems: 'center', backgroundColor: 'white' },
};

export class MessageInputView extends BaseView {
  constructor({ value = '', onChange = null, onEnter = null, placeholder = '', enabled = true } = {}) {
    super({ value, onChange, onEnter, placeholder, enabled });
  }

  template() { return `<div class="message-input"></div>`; }

  mountChildren() {
    Object.assign(this.element.style, messageInputStyles.inputSection);

    const form = new FormStyledView({ className: '' });
    this.element.appendChild(form.render());
    Object.assign(form.element.style, messageInputStyles.inputForm);
    this.children.push(form);

    const emoji = new EmojiInputView({
      value: this.props.value, onChange: this.props.onChange,
      onEnter: this.props.onEnter, placeholder: this.props.placeholder,
      isEnabled: this.props.enabled,
    });
    form.element.appendChild(emoji.render());
    this.children.push(emoji);
  }
}

export function MessageInput(props) {
  const instance = new MessageInputView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default MessageInput;
