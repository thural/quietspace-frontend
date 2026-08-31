import { BaseView } from '@/core/BaseView';
import { NavItemView } from './base/NavItem.js';
import { NavMenuView } from './menu/NavMenu.js';
import notificationService from '@/services/hook/navbar/notificationService.js';
import { createNotificationBadge } from '@/components/shared/NotificationBadge.js';
import { useAuthStore } from '@/services/store/zustand.js';
import { EVENT, createScopedEmitter } from '@/core/EventBus';

const icons = {
  home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  homeFill: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  search: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  searchFill: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="11" cy="11" r="8"/></svg>',
  bell: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  bellFill: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  chat: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  chatFill: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  user: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  userFill: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
};

export class NavbarView extends BaseView {
  constructor() {
    super();
    this._error = null;
    this._isAuthenticated = useAuthStore.getState().isAuthenticated;
    this._badge = createNotificationBadge();
    this.autoDispose(() => this._badge.destroy());
    try {
      this._data = notificationService();
    } catch (error) {
      this._error = error;
    }

    // Show/hide the navbar in response to auth events, no prop drilling.
    this._scoped = createScopedEmitter();
    this._scoped.on(EVENT.USER_LOGIN, () => this._setAuthenticated(true));
    this._scoped.on(EVENT.USER_LOGOUT, () => this._setAuthenticated(false));
    this.autoDispose(() => this._scoped.destroy());
  }

  _setAuthenticated(isAuthenticated) {
    this._isAuthenticated = isAuthenticated;
    if (this.element) {
      this.element.style.display = isAuthenticated ? 'flex' : 'none';
    }
  }

  template() {
    return `<div class="navbar" style="display:flex;flex-direction:column;align-items:center;padding:1rem;background:#fafafa;border-right:1px solid #dcdcdc;height:100vh;position:sticky;top:0;">
      <h1 style="margin:0 0 1rem;font-size:1.5rem;">QS</h1>
      <nav style="display:flex;flex-direction:column;gap:0.5rem;width:100%;"></nav>
      <div class="navbar-item menu" style="margin-top:auto;"></div>
    </div>`;
  }

  mountChildren() {
    if (this._error) {
      this.element.textContent = `Error loading navbar: ${this._error.message}`;
      return;
    }

    const nav = this.element.querySelector('nav');
    const pathName = window.location.pathname;
    const items = [
      { linkTo: '/feed', pathName, icon: icons.home, iconFill: icons.homeFill },
      { linkTo: '/search', pathName, icon: icons.search, iconFill: icons.searchFill },
      { linkTo: '/chat', pathName, icon: icons.chat, iconFill: icons.chatFill },
      { linkTo: '/profile', pathName, icon: icons.user, iconFill: icons.userFill },
      { linkTo: '/notification/all', pathName, icon: icons.bell, iconFill: icons.bellFill },
    ];

    items.forEach(item => {
      const navItem = new NavItemView(item);
      nav.appendChild(navItem.render());
      this.children.push(navItem);
      if (item.linkTo === '/notification/all') {
        this._badge.mount(navItem.element);
      }
    });

    const menuWrapper = this.element.querySelector('.menu');
    const menu = new NavMenuView();
    menuWrapper.appendChild(menu.render());
    this.children.push(menu);

    if (!this._isAuthenticated) {
      this.element.style.display = 'none';
    }
  }
}

export function Navbar() {
  const instance = new NavbarView();
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default Navbar;
