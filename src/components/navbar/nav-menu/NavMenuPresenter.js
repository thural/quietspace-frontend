import { BasePresenter } from '@/core/BasePresenter';
import { emit, EVENT, createScopedEmitter } from '@/core/EventBus';
import { navigatePath } from '@/modules/router/index.js';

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
      { to: '/saved', text: 'Saved' },
      { to: '/activity', text: 'Activity' },
      { to: '/settings', text: 'Settings' },
      { to: '/signout', text: 'Logout' },
    ];
  }

  onNavigate(path) {
    navigatePath(path);
  }

  getThemeToggle() {
    return {
      isDarkMode: this.services.themeStore.getState().isDarkMode,
      onToggle: (isDark) => {
        this.services.themeStore.getState().setThemeMode(isDark);
        emit(EVENT.THEME_CHANGE, { theme: isDark ? 'dark' : 'light' });
      },
    };
  }

  destroy() {
    if (this._scoped) {
      this._scoped.destroy();
    }
    super.destroy();
  }
}

export default NavMenuPresenter;
