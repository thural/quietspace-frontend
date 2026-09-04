import { BaseView } from '@/core/BaseView';
import { ListMenuView } from '@/components/shared/ListMenu.js';

/**
 * NavMenuView - Navigation menu (dumb view)
 * All business logic handled by NavMenuPresenter.
 */
export class NavMenuView extends BaseView {
  template() { return `<div class="nav-menu" style="position:relative;"></div>`; }

  setActiveLink(pathname) {
    if (!this.element || !pathname) return;
    this.element.querySelectorAll('a[data-path]').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('data-path') === pathname);
    });
  }

  mountChildren() {
    const menuIcon = document.createElement('div');
    menuIcon.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>';

    const menuLinks = this.presenter.getMenuLinks();
    const themeToggle = this.presenter.getThemeToggle();

    const listMenu = new ListMenuView({
      menuIcon,
      children: [...menuLinks, themeToggle]
    });
    this.element.appendChild(listMenu.render());
    this.children.push(listMenu);
  }
}

export function NavMenu() {
  const instance = new NavMenuView();
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default NavMenu;
