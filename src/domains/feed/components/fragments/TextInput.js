import { BaseView } from '@/core/BaseView';

export class TextInputView extends BaseView {
  constructor({ name = 'text', value = '', handleChange = null, createTextAreaStyled = null } = {}) {
    super({ name, value, handleChange, createTextAreaStyled });
  }

  template() {
    return `<div class="text-input"></div>`;
  }

  mountChildren() {
    if (this.props.createTextAreaStyled) {
      const input = this.props.createTextAreaStyled({
        name: this.props.name,
        value: this.props.value,
        handleChange: this.props.handleChange,
        placeholder: "what's on your mind?",
        maxLength: 999,
        minLength: 1,
      });
      input.mount(this.element);
      this.children.push(input);
    }
  }
}

export function TextInput(props) {
  const instance = new TextInputView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default TextInput;
