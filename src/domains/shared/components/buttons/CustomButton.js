import { BaseView } from '@/core/BaseView';

/**
 * CustomButtonView - A styled button component
 */
export class CustomButtonView extends BaseView {
  constructor({ label = '', onClick = null, className = '', disabled = false, type = 'button' } = {}) {
    super({ label, onClick, className, disabled, type });
  }

  template() {
    return `<button></button>`;
  }

  mountChildren() {
    const el = this.element;
    el.type = this.props.type;
    el.textContent = this.props.label;
    if (this.props.className) el.className = this.props.className;
    el.disabled = this.props.disabled;
    Object.assign(el.style, {
      padding: '0.5rem 1rem', borderRadius: '1rem', cursor: 'pointer', fontSize: '1rem',
    });
  }

  bindEvents() {
    if (this.props.onClick) {
      const handler = () => this.props.onClick();
      this.element.addEventListener('click', handler);
      this.autoDispose(() => this.element.removeEventListener('click', handler));
    }
  }
}

export function CustomButton(props) {
  const instance = new CustomButtonView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default CustomButton;
