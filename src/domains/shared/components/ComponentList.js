import { BaseView } from '@/core/BaseView';

/**
 * ComponentListView - Renders a list of components
 */
export class ComponentListView extends BaseView {
  constructor({ Component, list = [], props = {} } = {}) {
    super({ Component, list, props });
  }

  template() {
    return `<div class="component-list"></div>`;
  }

  mountChildren() {
    this.element.style.cssText = 'display:flex;flex-direction:column;';
    this.props.list.forEach((elemData) => {
      const instance = new this.props.Component({ ...elemData, ...this.props.props });
      this.element.appendChild(instance.render());
      this.children.push(instance);
    });
  }
}

export function ComponentList(props) {
  const instance = new ComponentListView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ComponentList;
