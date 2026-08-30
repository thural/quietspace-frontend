import { BaseView } from '@/core/BaseView';

/**
 * ConditionalView - Renders children only if isEnabled is true
 */
export class ConditionalView extends BaseView {
  constructor({ isEnabled = false, children = [] } = {}) {
    super({ isEnabled, children });
    this._didRender = false;
  }

  template() {
    return `<span></span>`;
  }

  render() {
    if (!this.props.isEnabled) {
      this.element = document.createElement('span');
      return this.element;
    }
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    if (childArray.length === 0) {
      this.element = document.createElement('span');
      return this.element;
    }
    if (childArray.length === 1 && childArray[0] instanceof HTMLElement) {
      this.element = childArray[0];
      this._didRender = true;
      return this.element;
    }
    this._didRender = true;
    const t = document.createElement('template');
    t.innerHTML = this.template().trim();
    this.element = t.content.firstElementChild;
    this.mountChildren();
    return this.element;
  }

  mountChildren() {
    if (!this.props.isEnabled) return;
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }
}

export function Conditional(props) {
  const instance = new ConditionalView(props);
  return {
    mount(container) {
      const el = instance.render();
      if (el) container.appendChild(el);
      return el;
    },
    destroy() { instance.destroy(); }
  };
}

export default Conditional;
