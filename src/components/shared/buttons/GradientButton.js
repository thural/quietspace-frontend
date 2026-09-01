import { BaseView } from '@/core/BaseView';

/**
 * GradientButtonView - A gradient-styled button
 */
export class GradientButtonView extends BaseView {
  constructor({ name = 'submit', from = 'blue', to = 'cyan', deg = 90, onClick = null } = {}) {
    super({ name, from, to, deg, onClick });
  }

  template() {
    return `<button type="button"></button>`;
  }

  mountChildren() {
    this.element.textContent = this.props.name;
    Object.assign(this.element.style, {
      padding: '0.5rem 1rem', borderRadius: '1rem', cursor: 'pointer',
      fontSize: 'medium', color: '#fff', border: 'none',
      background: `linear-gradient(${this.props.deg}deg, ${this.props.from}, ${this.props.to})`,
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

export function GradientButton(props) {
  const instance = new GradientButtonView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default GradientButton;
