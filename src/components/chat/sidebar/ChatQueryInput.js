import { BaseView } from '@/core/BaseView';
import { InputStyledView } from '@/components/shared/InputStyled.js';

const chatQueryStyles = {
  chatQuery: { width: '100%', margin: 'auto', display: 'flex', alignItems: 'center', height: 'fit-content', flexFlow: 'row nowrap', boxSizing: 'border-box', color: '#333', backgroundColor: '#f8f9fa', gap: '1rem', padding: '0.5rem' },
};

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
