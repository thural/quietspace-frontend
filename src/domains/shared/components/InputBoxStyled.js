import { BaseView } from '@/core/BaseView';

/**
 * InputBoxStyledView - A flex column container for inputs
 */
export class InputBoxStyledView extends BaseView {
  constructor({ children = [] } = {}) {
    super({ children });
  }

  template() {
    return `<div></div>`;
  }

  mountChildren() {
    Object.assign(this.element.style, {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
    });
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }
}

export function InputBoxStyled(props) {
  const instance = new InputBoxStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default InputBoxStyled;
