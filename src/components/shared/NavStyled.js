import { BaseView } from '@/core/BaseView';

/**
 * NavStyledView - A nav wrapper element
 */
export class NavStyledView extends BaseView {
  constructor({ className = '', children = [] } = {}) {
    super({ className, children });
  }

  template() {
    return `<nav></nav>`;
  }

  mountChildren() {
    if (this.props.className) this.element.className = this.props.className;
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }
}

export function NavStyled(props) {
  const instance = new NavStyledView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default NavStyled;
