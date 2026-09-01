import { BaseView } from '@/core/BaseView';

/**
 * OutlineButtonView - An outline variant button
 */
export class OutlineButtonView extends BaseView {
  constructor({ name = 'submit', onClick = null } = {}) {
    super({ name, onClick });
  }

  template() {
    return `<button type="button"></button>`;
  }

  mountChildren() {
    this.element.textContent = this.props.name;
    Object.assign(this.element.style, {
      padding: '0.5rem 1rem', borderRadius: '1rem', cursor: 'pointer',
      fontSize: 'medium', background: 'transparent', color: '#333',
      border: '1px solid #888',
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

export function OutlineButton(props) {
  const instance = new OutlineButtonView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default OutlineButton;
