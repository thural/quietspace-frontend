import ListMenu from '../../shared/ListMenu.js';
import { useThemeStore } from '@/services/store/zustand.js';

/**
 * NavMenu - Navigation menu with theme toggle
 * @returns {{ mount: Function, destroy: Function }}
 */
export function NavMenu() {
  let root = null;
  let listMenuInstance = null;

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'position:relative;';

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
      });
      themeToggle.appendChild(themeSwitch);
      themeToggle.appendChild(themeLabel);

      listMenuInstance = ListMenu({
        menuIcon,
        children: [savedLink, activityLink, settingsLink, logoutLink, themeToggle]
      });
      listMenuInstance.mount(root);

      container.appendChild(root);
      return root;
    },

    destroy() {
      listMenuInstance?.destroy();
      root?.remove();
      root = null;
      listMenuInstance = null;
    }
  };
}

function createMenuLink(to, text) {
  const link = document.createElement('a');
  link.href = to;
  link.style.cssText = 'display:block;padding:1.25rem;text-decoration:none;color:inherit;';
  link.textContent = text;
  link.addEventListener('click', (e) => {
    e.preventDefault();
    window.history.pushState({}, '', to);
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
  return link;
}

export default NavMenu;
