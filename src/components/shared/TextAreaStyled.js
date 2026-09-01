import { BaseView } from '@/core/BaseView';

/**
 * TextAreaStyledView - A styled textarea
 */
export class TextAreaStyledView extends BaseView {
  constructor({
    name = '', value = '', handleChange = null, placeholder = '',
    maxLength = 999, minLength = 0, hidden = false
  } = {}) {
    super({ name, value, handleChange, placeholder, maxLength, minLength, hidden });
  }

  template() {
    return `<textarea></textarea>`;
  }

  mountChildren() {
    const el = this.element;
    el.name = this.props.name;
    el.placeholder = this.props.placeholder;
    el.maxLength = this.props.maxLength;
    el.minLength = this.props.minLength;
    el.hidden = this.props.hidden;
    el.value = this.props.value;
    Object.assign(el.style, {
      width: '100%', resize: 'none', outline: 'none', boxSizing: 'border-box',
      borderRadius: '1rem', padding: '0.75rem', background: '#fafafa',
      border: '1px solid #dcdcdc',
    });
  }

  bindEvents() {
    if (this.props.handleChange) {
      const handler = (e) => this.props.handleChange(e);
      this.element.addEventListener('change', handler);
      this.autoDispose(() => this.element.removeEventListener('change', handler));
    }
  }
}

export function TextAreaStyled(props) {
  const instance = new TextAreaStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default TextAreaStyled;
