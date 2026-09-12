import { BaseView } from '@/core/BaseView';
import { TextInputStyledView } from '@/components/shared/TextInputStyled';

/**
 * TitleInputView - Title input field
 */
export class TitleInputView extends BaseView {
  constructor({ value = '', handleChange = null } = {}) {
    super({ value, handleChange });
  }

  template() {
    return `<div class="title-input"></div>`;
  }

  mountChildren() {
    const input = new TextInputStyledView({
      name: 'title',
      value: this.props.value,
      handleChange: this.props.handleChange,
      placeholder: 'type a title',
      minLength: '1',
      maxLength: '32',
    });
    this.element.appendChild(input.render());
    this.children.push(input);
  }
}

export function TitleInput(props) {
  const instance = new TitleInputView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default TitleInput;
