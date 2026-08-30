import { BaseView } from '@/core/BaseView';
import { TextAreaStyledView } from '@/components/shared/TextAreaStyled';

/**
 * TextInputView - Text input field
 */
export class TextInputView extends BaseView {
  constructor({ name = 'text', value = '', handleChange = null } = {}) {
    super({ name, value, handleChange });
  }

  template() {
    return `<div class="text-input"></div>`;
  }

  mountChildren() {
    const input = new TextAreaStyledView({
      name: this.props.name,
      value: this.props.value,
      handleChange: this.props.handleChange,
      placeholder: "what's on your mind?",
      maxLength: 999,
      minLength: 1,
    });
    this.element.appendChild(input.render());
    this.children.push(input);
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
