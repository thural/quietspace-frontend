import NavItem from './base/NavItem.js';
import NavMenu from './menu/NavMenu.js';
import { useNotification } from '@/services/hook/navbar/useNotification.js';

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

/**
 * Navbar - Main navigation bar
 * @returns {{ mount: Function, destroy: Function }}
 */
export function Navbar() {
  let root = null;
  let navItemInstances = [];
  let menuInstance = null;
  let navEl = null;

  try {
    const data = useNotification();
    const { hasPendingNotification, hasUnreadChat } = data;

    return {
      mount(container) {
        root = document.createElement('div');
        root.style.cssText = 'display:flex;flex-direction:column;align-items:center;padding:1rem;background:#fafafa;border-right:1px solid #dcdcdc;height:100vh;position:sticky;top:0;';

        const title = document.createElement('h1');
        title.textContent = 'QS';
        title.style.cssText = 'margin:0 0 1rem;font-size:1.5rem;';
        root.appendChild(title);

        navEl = document.createElement('nav');
        navEl.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;width:100%;';

        const pathName = window.location.pathname;
        const items = [
          { linkTo: '/feed', pathName, icon: icons.home, iconFill: icons.homeFill },
          { linkTo: '/search', pathName, icon: icons.search, iconFill: icons.searchFill },
          { linkTo: '/chat', pathName, icon: icons.chat, iconFill: icons.chatFill },
          { linkTo: '/profile', pathName, icon: icons.user, iconFill: icons.userFill },
          { linkTo: '/notification/all', pathName, icon: icons.bell, iconFill: icons.bellFill },
        ];

        items.forEach(item => {
          const instance = NavItem(item);
          instance.mount(navEl);
          navItemInstances.push(instance);
        });

        root.appendChild(navEl);

        const menuWrapper = document.createElement('div');
        menuWrapper.className = 'navbar-item menu';
        menuWrapper.style.cssText = 'margin-top:auto;';
        menuInstance = NavMenu();
        menuInstance.mount(menuWrapper);
        root.appendChild(menuWrapper);

        container.appendChild(root);
        return root;
      },

      destroy() {
        navItemInstances.forEach(i => i.destroy());
        menuInstance?.destroy();
        root?.remove();
        root = null;
        navItemInstances = [];
        menuInstance = null;
      }
    };
  } catch (error) {
    console.error(error);
    return {
      mount(container) {
        root = document.createElement('div');
        root.textContent = `Error loading navbar: ${error.message}`;
        container.appendChild(root);
        return root;
      },
      destroy() { root?.remove(); root = null; }
    };
  }
}

export default Navbar;
