import { BaseView } from '@/core/BaseView';
import { emit, EVENT } from '@/core/EventBus';

export class NavItemView extends BaseView {
  constructor({ linkTo = '', pathName = '', icon = '', iconFill = '', children = [] } = {}) {
    super({ linkTo, pathName, icon, iconFill, children });
  }

  template() { return `<div class="navbar-item" style="position:relative;display:flex;align-items:center;justify-content:center;"></div>`; }

  mountChildren() {
    const { linkTo, pathName, icon, iconFill, children } = this.props;
    const link = document.createElement('a');
    link.href = linkTo;
    link.style.cssText = 'text-decoration:none;color:inherit;display:flex;align-items:center;justify-content:center;padding:0.75rem;';
    link.innerHTML = pathName.includes(linkTo.slice(0, 5)) ? iconFill : icon;
    this.element.appendChild(link);

    const childArray = Array.isArray(children) ? children : [children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }

  bindEvents() {
    const anchor = this.element.querySelector('a');
    const clickHandler = (e) => {
      e.preventDefault();
      window.history.pushState({}, '', this.props.linkTo);
      emit(EVENT.ROUTE_NAVIGATE, this.props.linkTo);
    };
    anchor.addEventListener('click', clickHandler);
    this.autoDispose(() => anchor.removeEventListener('click', clickHandler));
  }
}

export function NavItem(props) {
  const instance = new NavItemView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default NavItem;
