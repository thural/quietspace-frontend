/**
 * ListMenu - Dropdown menu with icon toggle
 * @param {Object} options
 * @param {HTMLElement} [options.menuIcon] - Menu icon element
 * @param {HTMLElement[]} [options.children] - Menu items
 * @returns {{ mount: Function, destroy: Function }}
 */
export function ListMenu({ menuIcon = null, children = [] } = {}) {
  let root = null;
  let menuIconEl = null;
  let menuOverlay = null;
  let menuList = null;
  let toggleDisplay = null;
  let hideMenu = null;

  return {
    mount(container) {
      root = document.createDocumentFragment();

      menuIconEl = document.createElement('div');
      menuIconEl.style.cssText = 'cursor:pointer;';
      if (menuIcon instanceof HTMLElement) menuIconEl.appendChild(menuIcon);

      menuOverlay = document.createElement('div');
      menuOverlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:99;display:none;';

      menuList = document.createElement('div');
      menuList.style.cssText = 'position:absolute;background:#fafafa;border:1px solid #dcdcdc;border-radius:0.5rem;box-shadow:0 3px 6px rgba(0,0,0,0.15);z-index:100;display:none;min-width:150px;';

      const childArray = Array.isArray(children) ? children : [children];
      childArray.forEach(child => {
        if (child instanceof HTMLElement) menuList.appendChild(child);
      });

      toggleDisplay = (event) => {
        event.stopPropagation();
        const isVisible = menuList.style.display === 'block';
        menuList.style.display = isVisible ? 'none' : 'block';
        menuOverlay.style.display = isVisible ? 'none' : 'block';
      };

      hideMenu = (event) => {
        event.stopPropagation();
        menuList.style.display = 'none';
        menuOverlay.style.display = 'none';
      };

      menuIconEl.addEventListener('click', toggleDisplay);
      menuOverlay.addEventListener('click', hideMenu);
      menuList.addEventListener('click', hideMenu);

      root.appendChild(menuIconEl);
      root.appendChild(menuOverlay);
      root.appendChild(menuList);
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (menuIconEl && toggleDisplay) menuIconEl.removeEventListener('click', toggleDisplay);
      if (menuOverlay && hideMenu) menuOverlay.removeEventListener('click', hideMenu);
      if (menuList && hideMenu) menuList.removeEventListener('click', hideMenu);
      root?.remove();
      root = null;
      menuIconEl = null;
      menuOverlay = null;
      menuList = null;
      toggleDisplay = null;
      hideMenu = null;
    }
  };
}

export default ListMenu;
