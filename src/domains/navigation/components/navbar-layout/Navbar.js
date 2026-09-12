import { BaseView } from '@/core/BaseView';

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
  constructor({ isAuthenticated = false, createNavItem = null, createNavMenu = null } = {}) {
    super({ isAuthenticated, createNavItem, createNavMenu });
  }

  template() {
    return `<div class="navbar">
      <h1 class="navbar__logo">QS</h1>
      <nav class="navbar__items"></nav>
      <div class="navbar__bottom navbar__item menu"></div>
    </div>`;
  }

  setError(error) {
    if (error) {
      this.element.textContent = `Error loading navbar: ${error.message || error}`;
    }
  }

  setAuthenticated(isAuthenticated) {
    if (!isAuthenticated) {
      this.element.style.display = 'none';
    }
  }

  mountChildren() {
    if (this._error) {
      this.setError(this._error);
      return;
    }
  }

  render() {
    this.element = document.createElement('div');
    const templateEl = document.createElement('template');
    templateEl.innerHTML = this.template().trim();
    this.element = templateEl.content.firstElementChild;

    if (this._error) {
      this.setError(this._error);
      return this.element;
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
      if (this.props.createNavItem) {
        const navItem = this.props.createNavItem(item);
        const navEl = document.createElement('div');
        navItem.mount(navEl);
        nav.appendChild(navEl);
        this.children.push(navItem);
        if (item.linkTo === '/notification/all') {
          this.presenter.getBadge().mount(navEl);
        }
      }
    });

    const menuWrapper = this.element.querySelector('.menu');
    if (this.props.createNavMenu) {
      const menu = this.props.createNavMenu();
      const menuEl = document.createElement('div');
      menu.mount(menuEl);
      menuWrapper.appendChild(menuEl);
      this.children.push(menu);
    }

    this.mountChildren();
    this.bindEvents();

    return this.element;
  }

  bindEvents() {}
}

export function Navbar() {
  const instance = new NavbarView();
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default Navbar;
