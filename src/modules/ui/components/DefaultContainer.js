import { BaseView } from '@/core/BaseView';

/**
 * DefaultContainerView - A centered container with max-width
 */
export class DefaultContainerView extends BaseView {
  constructor({ size = '600px', children = [] } = {}) {
    super({ size, children });
  }

  template() {
    return `<div class="default-container"></div>`;
  }

  mountChildren() {
    if (this.props.size !== '600px') {
      this.element.style.maxWidth = this.props.size;
    }
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }
}

export function DefaultContainer(props) {
  const instance = new DefaultContainerView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default DefaultContainer;
