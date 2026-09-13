import { BaseView } from '@/core/BaseView';

/**
 * PassInputView - A password input field
 */
export class PassInputView extends BaseView {
  constructor({ name = '', value = '', handleChange = null } = {}) {
    super({ name, value, handleChange });
  }

  template() {
    return `<input type="password" />`;
  }

  mountChildren() {
    const el = this.element;
    el.name = this.props.name;
    el.placeholder = this.props.name;
    el.value = this.props.value;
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

export function PassInput(props) {
  const instance = new PassInputView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PassInput;
