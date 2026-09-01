import { BaseView } from '@/core/BaseView';
import { InputStyledView } from '@/components/shared/InputStyled.js';

export class ChatQueryInputView extends BaseView {
  constructor({ handleKeyDown = null, handleInputChange = null } = {}) {
    super({ handleKeyDown, handleInputChange });
  }

  template() { return `<div class="chat-query-input"></div>`; }

  mountChildren() {
    const input = new InputStyledView({
      placeholder: 'search a user ...',
      onKeyDown: this.props.handleKeyDown,
      onChange: this.props.handleInputChange,
    });
    this.element.appendChild(input.render());
    this.children.push(input);
  }
}

export function ChatQueryInput(props) {
  const instance = new ChatQueryInputView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatQueryInput;
