import { BaseView } from '@/core/BaseView';

/**
 * ClickableView - A clickable wrapper element
 */
export class ClickableView extends BaseView {
  constructor({ handleClick = null, text = '', className = '', children = [] } = {}) {
    super({ handleClick, text, className, children });
  }

  template() {
    return `<div class="clickable"></div>`;
  }

  mountChildren() {
    if (this.props.className) {
      this.element.className = `${this.props.className} clickable`;
    }
    if (this.props.text) {
      const p = document.createElement('p');
      p.textContent = this.props.text;
      this.element.appendChild(p);
    }
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }

  bindEvents() {
    if (this.props.handleClick) {
      const handler = (e) => this.props.handleClick(e);
      this.element.addEventListener('click', handler);
      this.autoDispose(() => this.element.removeEventListener('click', handler));
    }
  }
}

export function Clickable(props) {
  const instance = new ClickableView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default Clickable;
