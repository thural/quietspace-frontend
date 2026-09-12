import { BaseView } from '@/core/BaseView';
import { ListMenuView } from '@/components/shared/ListMenu';
import { ClickableView } from '@/components/shared/Clickable';

/**
 * ComboMenuView - Dropdown combo menu
 */
export class ComboMenuView extends BaseView {
  constructor({ options = [], selectedOption = '', textContent = '', handleSelect = null } = {}) {
    super({ options, selectedOption, textContent, handleSelect });
  }

  template() {
    return `<div class="combo-menu" style="position:relative;"></div>`;
  }

  mountChildren() {
    const menuIcon = document.createElement('div');
    menuIcon.textContent = `${this.props.selectedOption} ${this.props.textContent}`;

    const children = this.props.options.map(option => {
      const wrapper = document.createElement('div');
      const instance = new ClickableView({ text: option, handleClick: () => this.props.handleSelect?.(option) });
      wrapper.appendChild(instance.render());
      this.children.push(instance);
      return wrapper;
    });

    const menu = new ListMenuView({ menuIcon, children });
    this.element.appendChild(menu.render());
    this.children.push(menu);
  }
}

export function ComboMenu(props) {
  const instance = new ComboMenuView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ComboMenu;
