import { BaseView } from '@/core/BaseView';

export class BaseCardView extends BaseView {
  constructor({ className = '', children = [] } = {}) {
    super({ className, children });
  }

  template() { return `<div class="${this.props.className}" style="display:flex;flex-direction:column;"></div>`; }

  mountChildren() {
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }
}

export function BaseCard(props) {
  const instance = new BaseCardView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default BaseCard;
