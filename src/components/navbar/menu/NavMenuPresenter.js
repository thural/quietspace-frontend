import { BasePresenter } from '@/core/BasePresenter';
import { emit, EVENT, createScopedEmitter } from '@/core/EventBus';
import { useThemeStore } from '@/services/store/zustand.js';

function createMenuLink(to, text) {
  const link = document.createElement('a');
  link.href = to;
  link.setAttribute('data-path', to);
  link.style.cssText = 'display:block;padding:1.25rem;text-decoration:none;color:inherit;';
  link.textContent = text;
  link.addEventListener('click', (e) => {
    e.preventDefault();
    window.history.pushState({}, '', to);
    emit(EVENT.ROUTE_NAVIGATE, to);
  });
  return link;
}

export class NavMenuPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this._scoped = null;
    this.state = {};
  }

  onInit() {
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.ROUTE_AFTER_ENTER, (e) => this._setActiveLink(e.detail?.pathname));
  }

  onStateChange() {
    // view renders based on its template and mountChildren
  }

  _setActiveLink(pathname) {
    if (!pathname) return;
    this.view.setActiveLink(pathname);
  }

  getMenuLinks() {
    return [
      createMenuLink('/saved', 'Saved'),
      createMenuLink('/activity', 'Activity'),
      createMenuLink('/settings', 'Settings'),
      createMenuLink('/signout', 'Logout'),
    ];
  }

  getThemeToggle() {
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
    return themeToggle;
  }

  destroy() {
    if (this._scoped) {
      this._scoped.destroy();
    }
    super.destroy();
  }
}

export default NavMenuPresenter;
