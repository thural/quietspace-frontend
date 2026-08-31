import { BaseView } from '@/core/BaseView';
import { ListMenuView } from '../../shared/ListMenu.js';
import { useThemeStore } from '@/services/store/zustand.js';
import { emit, EVENT, createScopedEmitter } from '@/core/EventBus';

function createMenuLink(to, text) {
  const link = document.createElement('a');
  link.href = to;
  link.setAttribute('data-path', to);
  link.style.cssText = 'display:block;padding:1.25rem;text-decoration:none;color:inherit;';
  link.textContent = text;
  link.addEventListener('click', (e) => {
    e.preventDefault();
    window.history.pushState({}, '', to);
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
  return link;
}

export class NavMenuView extends BaseView {
  template() { return `<div class="nav-menu" style="position:relative;"></div>`; }

  constructor() {
    super();
    // Highlight the active link as routes change, driven by the EventBus.
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.ROUTE_AFTER_ENTER, (e) => this._setActiveLink(e.detail?.pathname));
    this.autoDispose(() => this._scoped.destroy());
  }

  _setActiveLink(pathname) {
    if (!this.element || !pathname) return;
    this.element.querySelectorAll('a[data-path]').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('data-path') === pathname);
    });
  }

  mountChildren() {
    const menuIcon = document.createElement('div');
    menuIcon.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>';

    const savedLink = createMenuLink('/saved', 'Saved');
    const activityLink = createMenuLink('/activity', 'Activity');
    const settingsLink = createMenuLink('/settings', 'Settings');
    const logoutLink = createMenuLink('/signout', 'Logout');

    const themeToggle = document.createElement('div');
    themeToggle.style.cssText = 'padding:1rem 0.5rem;display:flex;align-items:center;gap:0.5rem;cursor:pointer;';
    const themeLabel = document.createElement('span');
    themeLabel.textContent = 'Dark mode';
    const themeSwitch = document.createElement('input');
    themeSwitch.type = 'checkbox';
    themeSwitch.checked = useThemeStore.getState().isDarkMode;
    themeSwitch.addEventListener('change', (e) => {
      useThemeStore.getState().setThemeMode(e.target.checked);
      emit(EVENT.THEME_CHANGE, { theme: e.target.checked ? 'dark' : 'light' });
    });
    themeToggle.appendChild(themeSwitch);
    themeToggle.appendChild(themeLabel);

    const listMenu = new ListMenuView({
      menuIcon,
      children: [savedLink, activityLink, settingsLink, logoutLink, themeToggle]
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
