import { BaseView } from '@/core/BaseView';

/**
 * TextInputStyledView - A styled text input
 */
export class TextInputStyledView extends BaseView {
  constructor({
    name = '', value = '', handleChange = null, placeholder = '',
    maxLength = '999', minLength = '0', hidden = false
  } = {}) {
    super({ name, value, handleChange, placeholder, maxLength, minLength, hidden });
  }

  template() {
    return `<input type="text" />`;
  }

  mountChildren() {
    const el = this.element;
    el.name = this.props.name;
    el.placeholder = this.props.placeholder || this.props.name;
    el.value = this.props.value;
    el.maxLength = parseInt(this.props.maxLength, 10);
    el.minLength = parseInt(this.props.minLength, 10);
    el.hidden = this.props.hidden;
    Object.assign(el.style, {
      width: '100%', padding: '0.75rem', borderRadius: '1rem',
      background: '#fafafa', border: '1px solid #dcdcdc', boxSizing: 'border-box',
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

export function TextInputStyled(props) {
  const instance = new TextInputStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default TextInputStyled;
