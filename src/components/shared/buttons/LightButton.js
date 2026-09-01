import { BaseView } from '@/core/BaseView';

/**
 * LightButtonView - A light variant button
 */
export class LightButtonView extends BaseView {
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
      background: 'transparent', color: '#000', border: '1px solid #ccc',
      fontSize: '0.875rem',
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

export function LightButton(props) {
  const instance = new LightButtonView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default LightButton;
