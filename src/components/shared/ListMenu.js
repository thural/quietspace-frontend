import { BaseView } from '@/core/BaseView';

/**
 * ListMenuView - Dropdown menu with icon toggle
 */
export class ListMenuView extends BaseView {
  constructor({ menuIcon = null, children = [] } = {}) {
    super({ menuIcon, children });
  }

  template() {
    return `
      <div class="list-menu">
        <div class="list-menu__icon" data-action="toggle"></div>
        <div class="list-menu__overlay" data-action="hide"></div>
        <div class="list-menu__list" data-action="hide"></div>
      </div>
    `;
  }

  mountChildren() {
    const iconEl = this.$('.list-menu__icon');
    iconEl.style.cursor = 'pointer';
    if (this.props.menuIcon instanceof HTMLElement) iconEl.appendChild(this.props.menuIcon);

    const overlay = this.$('.list-menu__overlay');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:99;display:none;';

    const list = this.$('.list-menu__list');
    list.style.cssText = 'position:absolute;background:#fafafa;border:1px solid #dcdcdc;border-radius:0.5rem;box-shadow:0 3px 6px rgba(0,0,0,0.15);z-index:100;display:none;min-width:150px;';

    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) list.appendChild(child);
    });
  }

  bindEvents() {
    const iconEl = this.$('.list-menu__icon');
    const overlay = this.$('.list-menu__overlay');
    const list = this.$('.list-menu__list');

    const toggleDisplay = (event) => {
      event.stopPropagation();
      const isVisible = list.style.display === 'block';
      list.style.display = isVisible ? 'none' : 'block';
      overlay.style.display = isVisible ? 'none' : 'block';
    };

    const hideMenu = (event) => {
      event.stopPropagation();
      list.style.display = 'none';
      overlay.style.display = 'none';
    };

    iconEl.addEventListener('click', toggleDisplay);
    overlay.addEventListener('click', hideMenu);
    list.addEventListener('click', hideMenu);

    this.autoDispose(() => {
      iconEl.removeEventListener('click', toggleDisplay);
      overlay.removeEventListener('click', hideMenu);
      list.removeEventListener('click', hideMenu);
    });
  }
}

export function ListMenu(props) {
  const instance = new ListMenuView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default ListMenu;
