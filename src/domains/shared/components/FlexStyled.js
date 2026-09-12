import { BaseView } from '@/core/BaseView';

/**
 * FlexStyledView - A flex container
 */
export class FlexStyledView extends BaseView {
  constructor({ className = '', styles = {}, children = [] } = {}) {
    super({ className, styles, children });
  }

  template() {
    return `<div></div>`;
  }

  mountChildren() {
    if (this.props.className) this.element.className = this.props.className;
    Object.assign(this.element.style, { display: 'flex', ...this.props.styles });
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }
}

export function FlexStyled(props) {
  const instance = new FlexStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default FlexStyled;
