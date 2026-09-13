import { BaseView } from '@/core/BaseView';

/**
 * BoxStyledView - A styled div wrapper
 */
export class BoxStyledView extends BaseView {
  constructor({ className = '', styles = {}, children = [] } = {}) {
    super({ className, styles, children });
  }

  template() {
    return `<div></div>`;
  }

  mountChildren() {
    if (this.props.className) this.element.className = this.props.className;
    Object.assign(this.element.style, this.props.styles);
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }
}

export function BoxStyled(props) {
  const instance = new BoxStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default BoxStyled;
