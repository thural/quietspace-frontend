import { BaseView } from '@/core/BaseView';

/**
 * FormStyledView - A form wrapper with flex column layout
 */
export class FormStyledView extends BaseView {
  constructor({ className = '', onSubmit = null, children = [] } = {}) {
    super({ className, onSubmit, children });
  }

  template() {
    return `<form></form>`;
  }

  mountChildren() {
    if (this.props.className) this.element.className = this.props.className;
    Object.assign(this.element.style, {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      margin: '0',
      width: '100%',
      height: '100%',
    });
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }

  bindEvents() {
    if (this.props.onSubmit) {
      const handler = (e) => { e.preventDefault(); this.props.onSubmit(e); };
      this.element.addEventListener('submit', handler);
      this.autoDispose(() => this.element.removeEventListener('submit', handler));
    }
  }
}

export function FormStyled(props) {
  const instance = new FormStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default FormStyled;
