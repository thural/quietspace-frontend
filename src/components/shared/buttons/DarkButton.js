import { BaseView } from '@/core/BaseView';

/**
 * DarkButtonView - A dark filled button
 */
export class DarkButtonView extends BaseView {
  constructor({ name = 'submit', handleClick = null } = {}) {
    super({ name, handleClick });
  }

  template() {
    return `<button type="button"></button>`;
  }

  mountChildren() {
    this.element.textContent = this.props.name;
    Object.assign(this.element.style, {
      padding: '0.5rem 1rem', borderRadius: '1rem', cursor: 'pointer',
      background: '#000', color: '#fff', border: 'none', fontSize: '0.875rem',
    });
  }

  bindEvents() {
    if (this.props.handleClick) {
      const handler = () => this.props.handleClick();
      this.element.addEventListener('click', handler);
      this.autoDispose(() => this.element.removeEventListener('click', handler));
    }
  }
}

export function DarkButton(props) {
  const instance = new DarkButtonView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default DarkButton;
